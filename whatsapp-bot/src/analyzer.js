/**
 * Extract numbers from free text.
 * Supports: 12, 12.5, 12,5, 1 234, 1.234,56, +10, -3.2
 */
export function extractNumbers(text, locale = 'uk-UA') {
  if (!text) return []
  const matches = text.match(/(?<![\w.])[-+]?\d{1,3}(?:[ .\u00a0]\d{3})*(?:[.,]\d+)?|(?<![\w.])[-+]?\d+(?:[.,]\d+)?/g)
  if (!matches) return []

  return matches
    .map((raw) => {
      const cleaned = raw.replace(/\u00a0/g, ' ').trim()
      let normalized = cleaned.replace(/\s/g, '')
      if (normalized.includes(',') && normalized.includes('.')) {
        // 1.234,56 → 1234.56
        normalized = normalized.replace(/\./g, '').replace(',', '.')
      } else if (normalized.includes(',')) {
        normalized = normalized.replace(',', '.')
      }
      const value = Number(normalized)
      if (!Number.isFinite(value)) return null
      return { raw: cleaned, value }
    })
    .filter(Boolean)
}

export function analyzeMessages(messages, options = {}) {
  const {
    numberLocale = 'uk-UA',
    keyLineMinLength = 8,
    ignoreCommands = true,
    commandPrefixes = ['!'],
  } = options

  const bySender = new Map()
  const numbers = []
  const keyLines = []

  for (const msg of messages) {
    const text = (msg.text || '').trim()
    if (!text) continue
    if (ignoreCommands && commandPrefixes.some((p) => text.startsWith(p))) continue

    const sender = msg.senderName || msg.senderJid || 'unknown'
    if (!bySender.has(sender)) {
      bySender.set(sender, { sender, count: 0, sum: 0, numbers: [] })
    }
    const bucket = bySender.get(sender)
    bucket.count += 1

    const found = extractNumbers(text, numberLocale)
    for (const item of found) {
      numbers.push({
        ...item,
        sender,
        time: msg.ts,
        text,
      })
      bucket.sum += item.value
      bucket.numbers.push(item.value)
    }

    if (text.length >= keyLineMinLength && found.length > 0) {
      keyLines.push({ text, sender, time: msg.ts })
    }
  }

  const sum = numbers.reduce((acc, n) => acc + n.value, 0)
  const avg = numbers.length ? sum / numbers.length : 0

  return {
    messageCount: messages.length,
    senderCount: bySender.size,
    numberCount: numbers.length,
    numberSum: sum,
    numberAvg: avg,
    bySender: [...bySender.values()].sort((a, b) => b.count - a.count),
    numbers,
    keyLines: keyLines.slice(-20),
  }
}

export function formatNumber(value, locale = 'uk-UA') {
  return new Intl.NumberFormat(locale, { maximumFractionDigits: 2 }).format(value)
}
