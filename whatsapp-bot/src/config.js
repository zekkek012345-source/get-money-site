import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const root = path.resolve(__dirname, '..')

function readJson(filePath) {
  return JSON.parse(fs.readFileSync(filePath, 'utf8'))
}

export function loadConfig() {
  const localPath = path.join(root, 'config.local.json')
  const examplePath = path.join(root, 'config.example.json')
  const source = fs.existsSync(localPath) ? localPath : examplePath
  const config = readJson(source)
  config.__path = source
  config.__root = root
  return config
}

export function pathsFromConfig(config) {
  return {
    root: config.__root,
    auth: path.join(config.__root, 'auth_info'),
    dataDir: path.join(config.__root, 'data'),
    messages: path.join(config.__root, 'data', 'messages.json'),
    state: path.join(config.__root, 'data', 'state.json'),
  }
}
