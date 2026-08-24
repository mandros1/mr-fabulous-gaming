const fs = require('fs')
const path = require('path')

function loadDotEnv() {
  const envPath = path.join(__dirname, '..', '.env')
  if (!fs.existsSync(envPath)) return

  for (const line of fs.readFileSync(envPath, 'utf8').split('\n')) {
    const trimmed = line.trim()
    if (!trimmed || trimmed.startsWith('#')) continue
    const eq = trimmed.indexOf('=')
    if (eq === -1) continue
    const key = trimmed.slice(0, eq).trim()
    let value = trimmed.slice(eq + 1).trim()
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1)
    }
    if (!(key in process.env)) process.env[key] = value
  }
}

function fakeRes() {
  const res = {
    statusCode: 200,
    headers: {},
    setHeader(name, value) {
      this.headers[name] = value
    },
    status(code) {
      this.statusCode = code
      return this
    },
    json(body) {
      this.body = body
      return this
    },
  }
  return res
}

async function main() {
  loadDotEnv()

  const handler = require('../api/yt-status.js')
  const res = fakeRes()

  console.log('Calling api/yt-status.js handler...\n')
  await handler({}, res)

  console.log(`Status: ${res.statusCode}`)
  console.log(`Cache-Control: ${res.headers['Cache-Control']}`)
  console.log('Body:', JSON.stringify(res.body, null, 2))
}

main().catch(err => {
  console.error('Test harness crashed (this indicates a bug in the harness itself, not the handler — the handler catches its own errors):')
  console.error(err)
  process.exit(1)
})
