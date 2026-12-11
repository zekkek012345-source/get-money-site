import fs from 'node:fs'

function ensureParent(filePath) {
  fs.mkdirSync(filePath.replace(/[^/\\]+$/, ''), { recursive: true })
}

export function loadJson(filePath, fallback) {
  try {
    if (!fs.existsSync(filePath)) return structuredClone(fallback)
    return JSON.parse(fs.readFileSync(filePath, 'utf8'))
  } catch {
    return structuredClone(fallback)
  }
}

export function saveJson(filePath, value) {
  ensureParent(filePath)
  fs.writeFileSync(filePath, JSON.stringify(value, null, 2), 'utf8')
}

export function createMessageStore(filePath) {
  const data = loadJson(filePath, { messages: [] })

  return {
    all() {
      return data.messages
    },
    add(entry) {
      data.messages.push(entry)
      if (data.messages.length > 5000) {
        data.messages = data.messages.slice(-4000)
      }
      saveJson(filePath, data)
    },
    clear() {
      data.messages = []
      saveJson(filePath, data)
    },
    inWindow(hours) {
      const cutoff = Date.now() - hours * 60 * 60 * 1000
      return data.messages.filter((m) => m.ts >= cutoff)
    },
  }
}
