import Nav from './components/Nav'
import Footer from './components/Footer'
import Link from 'next/link'
import './home.css'

export default function Home() {
  return (
    <>
      <Nav />

      <main className="home-main">
        {/* ── Hero ── */}
        <section className="hero">
          <div className="hero-grid-bg" aria-hidden="true" />
          <div className="hero-inner">
            <p className="hero-eyebrow">Live Streaming &amp; Gaming Content</p>
            <h1 className="hero-title">
              Welcome to<br />
              <span className="hero-title-brand">Mr. Fabulous</span><br />
              Gaming
            </h1>
            <p className="hero-sub">
              High-energy streams, gaming highlights, and a community built for real ones.
              Watch live, clip the highlights, join the chat.
            </p>
            <div className="hero-ctas">
              <a
                href="https://www.tiktok.com/@mr.fabulous486"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
              >
                Follow on TikTok
              </a>
              <a
                href="https://www.twitch.tv/mrfabulousy"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-ghost"
              >
                Watch on Twitch
              </a>
              <a
                href="https://www.instagram.com/mr.fabul0s"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
              >
                Follow on Instagram
              </a>
              <a
                href="https://wuww.youtube.com/@mrfabulos0"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-ghost"
              >
                Watch on Youtube
              </a>
            </div>
          </div>
          <div className="hero-glow" aria-hidden="true" />
        </section>

        {/* ── What We Do ── */}
        <section className="features">
          <div className="features-inner">
            <h2 className="section-title">What to Expect</h2>
            <div className="features-grid">
              <div className="feature-card">
                <span className="feature-icon">🎮</span>
                <h3>Live Gaming Streams</h3>
                <p>High-energy live sessions across multiple titles — FPS, RPG, and everything in between.</p>
              </div>
              <div className="feature-card">
                <span className="feature-icon">✂️</span>
                <h3>TikTok Highlights</h3>
                <p>The best clips, funny moments, and skill showcases posted daily to TikTok.</p>
              </div>
              <div className="feature-card">
                <span className="feature-icon">💬</span>
                <h3>Community First</h3>
                <p>An active, welcoming community where every viewer is part of the stream.</p>
              </div>
            </div>
          </div>
        </section>

        {/* ── Legal Notice ── */}
        <section className="legal-strip">
          <div className="legal-strip-inner">
            <p>
              By using our content or services you agree to our{' '}
              <Link href="/terms">Terms of Service</Link> and{' '}
              <Link href="/privacy">Privacy Policy</Link>.
            </p>
          </div>
        </section>
      </main>

      <Footer />
    </>
  )
}
