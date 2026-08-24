// Local test harness for api/twitch-status.js.
//
// That file is written as a Vercel serverless function (module.exports = async (req, res) => ...),
// so it can't be hit over HTTP with plain `node`/`next dev` — Vercel's /api routing only exists
// during an actual Vercel deployment or `vercel dev`. This script instead calls the handler
// directly in-process with a minimal fake req/res, so you can sanity-check the Twitch API calls
// and credentials without deploying.
//
// Usage:
//   1. Create a `.env` file in the project root with:
//        TWITCH_CLIENT_ID=your_client_id
//        TWITCH_CLIENT_SECRET=your_client_secret
//   2. npm run test:twitch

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

  if (!process.env.TWITCH_CLIENT_ID || !process.env.TWITCH_CLIENT_SECRET) {
    console.warn(
      'TWITCH_CLIENT_ID / TWITCH_CLIENT_SECRET are not set — the handler will short-circuit and report { live: false }.\n' +
      'Set them in a .env file (see the comment at the top of this script) to actually hit the Twitch API.\n'
    )
  }

  const handler = require('../api/twitch-status.js')
  const res = fakeRes()

  console.log('Calling api/twitch-status.js handler...\n')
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
