// Vercel serverless function (zero-config /api convention) — deployed independently
// of the statically-exported Next.js app, so it works even with `output: 'export'`.
//
// Requires TWITCH_CLIENT_ID and TWITCH_CLIENT_SECRET set as Vercel environment
// variables (see README "Live Status" section). Holds the app access token
// server-side only — it must never reach the browser.

const CHANNEL_LOGIN = 'mrfabulousy'

let cachedToken = null // { token, expiresAt }

async function getAppAccessToken() {
  if (cachedToken && cachedToken.expiresAt > Date.now()) {
    return cachedToken.token
  }

  const params = new URLSearchParams({
    client_id: process.env.TWITCH_CLIENT_ID,
    client_secret: process.env.TWITCH_CLIENT_SECRET,
    grant_type: 'client_credentials',
  })

  const res = await fetch(`https://id.twitch.tv/oauth2/token?${params}`, { method: 'POST' })
  if (!res.ok) {
    throw new Error(`Twitch token request failed: ${res.status}`)
  }
  const data = await res.json()

  cachedToken = {
    token: data.access_token,
    // refresh a minute early to avoid edge-of-expiry failures
    expiresAt: Date.now() + (data.expires_in - 60) * 1000,
  }
  return cachedToken.token
}

module.exports = async function handler(req, res) {
  res.setHeader('Cache-Control', 's-maxage=30, stale-while-revalidate=60')

  if (!process.env.TWITCH_CLIENT_ID || !process.env.TWITCH_CLIENT_SECRET) {
    res.status(200).json({ live: false })
    return
  }

  try {
    const token = await getAppAccessToken()
    const streamsRes = await fetch(
      `https://api.twitch.tv/helix/streams?user_login=${CHANNEL_LOGIN}`,
      {
        headers: {
          'Client-Id': process.env.TWITCH_CLIENT_ID,
          Authorization: `Bearer ${token}`,
        },
      }
    )
    if (!streamsRes.ok) {
      throw new Error(`Twitch streams request failed: ${streamsRes.status}`)
    }
    const { data } = await streamsRes.json()
    const stream = data && data[0]

    res.status(200).json(
      stream
        ? { live: true, title: stream.title, viewerCount: stream.viewer_count }
        : { live: false }
    )
  } catch (err) {
    // Fail quiet — a broken status check should never break the page.
    res.status(200).json({ live: false })
  }
}
