import makeWASocket, {
  DisconnectReason,
  useMultiFileAuthState,
  fetchLatestBaileysVersion,
  jidNormalizedUser,
} from '@whiskeysockets/baileys'
import { Boom } from '@hapi/boom'
import qrcode from 'qrcode-terminal'
import pino from 'pino'
import { loadConfig, pathsFromConfig } from './config.js'
import { createMessageStore, loadJson, saveJson } from './store.js'
import { analyzeMessages } from './analyzer.js'
import { renderReport } from './formatter.js'

const config = loadConfig()
const paths = pathsFromConfig(config)
const store = createMessageStore(paths.messages)
const state = loadJson(paths.state, { resolvedGroupJid: '' })

let sock
let resolvedGroupJid = state.resolvedGroupJid || config.groupJid || ''
let autoTimer = null

function getText(message) {
  if (!message) return ''
  return (
    message.conversation ||
    message.extendedTextMessage?.text ||
    message.imageMessage?.caption ||
    message.videoMessage?.caption ||
    message.documentMessage?.caption ||
    ''
  )
}

function isCommand(text, name) {
  const trigger = config.commands?.[name]
  if (!trigger) return false
  return text.trim().toLowerCase() === String(trigger).toLowerCase()
}

async function resolveGroupJid(socket) {
  if (config.groupJid) {
    resolvedGroupJid = config.groupJid
    state.resolvedGroupJid = resolvedGroupJid
    saveJson(paths.state, state)
    return resolvedGroupJid
  }

  const needle = String(config.groupNameContains || '').trim().toLowerCase()
  if (!needle) {
    throw new Error('Вкажіть groupJid або groupNameContains у config.local.json')
  }

  const groups = await socket.groupFetchAllParticipating()
  const matches = Object.values(groups).filter((g) =>
    String(g.subject || '').toLowerCase().includes(needle)
  )

  if (!matches.length) {
    throw new Error(`Групу з назвою, що містить "${config.groupNameContains}", не знайдено. Запустіть npm run groups`)
  }
  if (matches.length > 1) {
    const list = matches.map((g) => `${g.subject} (${g.id})`).join('\n')
    throw new Error(`Знайдено кілька груп. Уточніть groupJid:\n${list}`)
  }

  resolvedGroupJid = matches[0].id
  state.resolvedGroupJid = resolvedGroupJid
  saveJson(paths.state, state)
  console.log(`Група знайдена: ${matches[0].subject} → ${resolvedGroupJid}`)
  return resolvedGroupJid
}

async function deliver(text) {
  const mode = config.delivery?.mode || 'group'
  if (mode === 'dm') {
    const dmJid = config.delivery?.dmJid
    if (!dmJid) throw new Error('delivery.mode=dm потребує delivery.dmJid')
    await sock.sendMessage(dmJid, { text })
    return
  }
  await sock.sendMessage(resolvedGroupJid, { text })
}

function buildAnalysis(hours = config.windowHours || 24) {
  const messages = store.inWindow(hours)
  return analyzeMessages(messages, {
    numberLocale: config.analysis?.numberLocale || 'uk-UA',
    keyLineMinLength: config.analysis?.keyLineMinLength ?? 8,
    ignoreCommands: config.analysis?.ignoreCommands !== false,
  })
}

async function sendSummary(kind = 'summary') {
  const analysis = buildAnalysis()
  const report = renderReport(kind, analysis, config, {
    fromTs: Date.now() - (config.windowHours || 24) * 3600 * 1000,
    toTs: Date.now(),
  })
  await deliver(report)
}

async function handleIncoming(msg) {
  const remoteJid = msg.key.remoteJid
  if (!remoteJid?.endsWith('@g.us')) return
  if (!resolvedGroupJid) return
  if (jidNormalizedUser(remoteJid) !== jidNormalizedUser(resolvedGroupJid) && remoteJid !== resolvedGroupJid) {
    return
  }

  const text = getText(msg.message).trim()
  if (!text) return

  const senderJid = msg.key.participant || msg.participant || remoteJid
  let senderName = senderJid
  try {
    const meta = await sock.groupMetadata(remoteJid)
    const person = meta.participants.find((p) => p.id === senderJid)
    senderName = person?.notify || person?.name || senderJid.split('@')[0]
  } catch {
    senderName = senderJid.split('@')[0]
  }

  if (isCommand(text, 'help')) {
    const c = config.commands || {}
    await deliver(
      [
        '*Команди бота*',
        `${c.summary || '!підсумок'} — структурований підсумок`,
        `${c.stats || '!статистика'} — короткі числа`,
        `${c.reset || '!скинути'} — очистити локальну історію`,
        `${c.help || '!допомога'} — ця довідка`,
        '',
        'Формат відповіді міняється в config.local.json → formats',
      ].join('\n')
    )
    return
  }

  if (isCommand(text, 'summary')) {
    await sendSummary('summary')
    return
  }

  if (isCommand(text, 'stats')) {
    await sendSummary('stats')
    return
  }

  if (isCommand(text, 'reset')) {
    store.clear()
    await deliver('Локальну історію повідомлень очищено.')
    return
  }

  store.add({
    id: msg.key.id,
    groupJid: remoteJid,
    senderJid,
    senderName,
    text,
    ts: Number(msg.messageTimestamp) * 1000 || Date.now(),
  })
}

function setupAutoSummary() {
  if (autoTimer) clearInterval(autoTimer)
  const enabled = config.autoSummary?.enabled
  const every = Number(config.autoSummary?.everyMinutes || 0)
  if (!enabled || every <= 0) return
  autoTimer = setInterval(() => {
    sendSummary('summary').catch((err) => console.error('auto summary failed', err))
  }, every * 60 * 1000)
  console.log(`Авто-підсумок кожні ${every} хв`)
}

async function start() {
  const { state: authState, saveCreds } = await useMultiFileAuthState(paths.auth)
  const { version } = await fetchLatestBaileysVersion()

  sock = makeWASocket({
    version,
    auth: authState,
    logger: pino({ level: 'silent' }),
    printQRInTerminal: false,
    syncFullHistory: false,
  })

  sock.ev.on('creds.update', saveCreds)

  sock.ev.on('connection.update', async (update) => {
    const { connection, lastDisconnect, qr } = update
    if (qr) {
      console.log('\nСкануйте QR у WhatsApp → Налаштування → Пов’язані пристрої:\n')
      qrcode.generate(qr, { small: true })
    }

    if (connection === 'open') {
      try {
        await resolveGroupJid(sock)
        console.log('Підключено. Слухаю групу:', resolvedGroupJid)
        console.log(`Конфіг: ${config.__path}`)
        setupAutoSummary()
      } catch (err) {
        console.error(err.message || err)
        process.exit(1)
      }
    }

    if (connection === 'close') {
      const code =
        lastDisconnect?.error instanceof Boom
          ? lastDisconnect.error.output.statusCode
          : 0
      const shouldReconnect = code !== DisconnectReason.loggedOut
      console.log('Зʼєднання закрито. Перепідключення:', shouldReconnect)
      if (shouldReconnect) start()
      else console.log('Сесію розлогінено. Видаліть auth_info/ і запустіть знову.')
    }
  })

  sock.ev.on('messages.upsert', async ({ messages, type }) => {
    if (type !== 'notify') return
    for (const msg of messages) {
      if (msg.key.fromMe) continue
      try {
        await handleIncoming(msg)
      } catch (err) {
        console.error('message handler error', err)
      }
    }
  })
}

start().catch((err) => {
  console.error(err)
  process.exit(1)
})
