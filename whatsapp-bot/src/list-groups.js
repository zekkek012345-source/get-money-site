import makeWASocket, {
  DisconnectReason,
  useMultiFileAuthState,
  fetchLatestBaileysVersion,
} from '@whiskeysockets/baileys'
import { Boom } from '@hapi/boom'
import qrcode from 'qrcode-terminal'
import pino from 'pino'
import { loadConfig, pathsFromConfig } from './config.js'

const config = loadConfig()
const paths = pathsFromConfig(config)

async function main() {
  const { state, saveCreds } = await useMultiFileAuthState(paths.auth)
  const { version } = await fetchLatestBaileysVersion()
  const sock = makeWASocket({
    version,
    auth: state,
    logger: pino({ level: 'silent' }),
    printQRInTerminal: false,
  })

  sock.ev.on('creds.update', saveCreds)

  sock.ev.on('connection.update', async (update) => {
    const { connection, lastDisconnect, qr } = update
    if (qr) {
      console.log('\nСкануйте QR у WhatsApp → Пов’язані пристрої:\n')
      qrcode.generate(qr, { small: true })
    }
    if (connection === 'open') {
      const groups = await sock.groupFetchAllParticipating()
      const rows = Object.values(groups)
        .map((g) => ({ name: g.subject, jid: g.id, size: g.participants?.length || 0 }))
        .sort((a, b) => a.name.localeCompare(b.name, 'uk'))

      console.log('\nГрупи цього акаунта:\n')
      for (const g of rows) {
        console.log(`- ${g.name}`)
        console.log(`  jid: ${g.jid}  (учасників: ${g.size})`)
      }
      console.log('\nСкопіюйте потрібний jid у config.local.json → groupJid\n')
      process.exit(0)
    }
    if (connection === 'close') {
      const code = lastDisconnect?.error instanceof Boom
        ? lastDisconnect.error.output.statusCode
        : 0
      if (code !== DisconnectReason.loggedOut) {
        console.error('Зʼєднання закрито, спробуйте ще раз:', lastDisconnect?.error?.message)
      }
      process.exit(1)
    }
  })
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
