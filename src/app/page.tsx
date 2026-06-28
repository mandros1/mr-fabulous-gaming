import Nav from './components/Nav'
import Footer from './components/Footer'
import Image from 'next/image'
import Link from 'next/link'
import './home.css'

export default function Home() {
  return (
    <>
      <Nav />

      <main className="home-main">

        {/* ── Hero Video ── */}
        <section className="hero">
          <video
            className="hero-video"
            src="/hero-placeholder.mp4"
            autoPlay
            loop
            muted
            playsInline
          />
          <div className="hero-overlay" />
          <div className="hero-glow" aria-hidden="true" />

          <div className="hero-inner">
            <p className="hero-eyebrow">Live Streaming &amp; Gaming Content</p>
            <h1 className="hero-title">
              Welcome to<br />
              <span className="hero-title-brand">Mr. Fabulous</span><br />
              Gaming
            </h1>
            <p className="hero-sub">
              High-energy streams, gaming highlights, and a community built for real ones.
              No schedules — just good sessions.
            </p>

            {/* Two CTA groups: Follow / Watch */}
            <div className="hero-cta-groups">
              <div className="cta-group">
                <span className="cta-group-label">Follow</span>
                <div className="cta-row">
                  <a
                    href="https://www.tiktok.com/@mr.fabulous486"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-tiktok"
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.28 6.28 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.69a8.18 8.18 0 0 0 4.78 1.52V6.73a4.85 4.85 0 0 1-1.01-.04z"/></svg>
                    TikTok
                  </a>
                  <a
                    href="https://www.instagram.com/mr.fabul0s"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-instagram"
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z"/></svg>
                    Instagram
                  </a>
                </div>
              </div>

              <div className="cta-group">
                <span className="cta-group-label">Watch Live</span>
                <div className="cta-row">
                  <a
                    href="https://www.twitch.tv/mrfabulousy"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-twitch"
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M11.571 4.714h1.715v5.143H11.57zm4.715 0H18v5.143h-1.714zM6 0L1.714 4.286v15.428h5.143V24l4.286-4.286h3.428L22.286 12V0zm14.571 11.143l-3.428 3.428h-3.429l-3 3v-3H6.857V1.714h13.714z"/></svg>
                    Twitch
                  </a>
                  <a
                    href="https://www.youtube.com/@mrfabulousgaming"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-youtube"
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M23.495 6.205a3.007 3.007 0 0 0-2.088-2.088c-1.87-.501-9.396-.501-9.396-.501s-7.507-.01-9.396.501A3.007 3.007 0 0 0 .527 6.205a31.247 31.247 0 0 0-.522 5.805 31.247 31.247 0 0 0 .522 5.783 3.007 3.007 0 0 0 2.088 2.088c1.868.502 9.396.502 9.396.502s7.506 0 9.396-.502a3.007 3.007 0 0 0 2.088-2.088 31.247 31.247 0 0 0 .5-5.783 31.247 31.247 0 0 0-.5-5.805zM9.609 15.601V8.408l6.264 3.602z"/></svg>
                    YouTube
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── About Me ── */}
        <section className="about">
          <div className="about-inner">
            <div className="about-avatar">
              <Image
                src="/logo.png"
                alt="Mr. Fabulous Gaming"
                width={160}
                height={160}
                style={{ borderRadius: '50%', objectFit: 'cover' }}
              />
              <span className="about-avatar-name">Mr. Fabulous</span>
            </div>
            <div className="about-content">
              <p className="about-eyebrow">About Me</p>
              <h2>Software Developer, Dad of Two & Gamer Who Refuses to Grow Up 🎮</h2>
              <p>
                I play R6 Siege, Tarkov, Baldur&apos;s Gate, Oblivion — and pretty much anything
                else that catches my attention. Sometimes seriously. Sometimes catastrophically.
                Always entertaining.
              </p>
              <p>
                I stream a few times a week, solo or with the squad. No schedule, no pressure —
                just good sessions when the time is right.
              </p>
              <div className="about-tags">
                {['R6 Siege', 'Escape from Tarkov', "Baldur's Gate 3", 'Oblivion Remastered', 'Croatian Gaming', 'FPS', 'RPG'].map(tag => (
                  <span key={tag} className="about-tag">#{tag.replace(/ /g, '')}</span>
                ))}
              </div>
              <div className="about-links">
                <a href="https://www.youtube.com/@mrfabulous0" target="_blank" rel="noopener noreferrer" className="about-link about-link-youtube">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M23.495 6.205a3.007 3.007 0 0 0-2.088-2.088c-1.87-.501-9.396-.501-9.396-.501s-7.507-.01-9.396.501A3.007 3.007 0 0 0 .527 6.205a31.247 31.247 0 0 0-.522 5.805 31.247 31.247 0 0 0 .522 5.783 3.007 3.007 0 0 0 2.088 2.088c1.868.502 9.396.502 9.396.502s7.506 0 9.396-.502a3.007 3.007 0 0 0 2.088-2.088 31.247 31.247 0 0 0 .5-5.783 31.247 31.247 0 0 0-.5-5.805zM9.609 15.601V8.408l6.264 3.602z"/></svg>
                  @mrfabulous0
                </a>
                <a href="https://www.twitch.tv/mrfabulousy" target="_blank" rel="noopener noreferrer" className="about-link about-link-twitch">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M11.571 4.714h1.715v5.143H11.57zm4.715 0H18v5.143h-1.714zM6 0L1.714 4.286v15.428h5.143V24l4.286-4.286h3.428L22.286 12V0zm14.571 11.143l-3.428 3.428h-3.429l-3 3v-3H6.857V1.714h13.714z"/></svg>
                  twitch.tv/mrfabulousy
                </a>
                <a href="https://www.tiktok.com/@mr.fabulous486" target="_blank" rel="noopener noreferrer" className="about-link about-link-tiktok">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.28 6.28 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.69a8.18 8.18 0 0 0 4.78 1.52V6.73a4.85 4.85 0 0 1-1.01-.04z"/></svg>
                  @mr.fabulous486
                </a>
                <a href="https://www.instagram.com/mr.fabul0s" target="_blank" rel="noopener noreferrer" className="about-link about-link-instagram">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z"/></svg>
                  @mr.fabul0s
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* ── What to Expect ── */}
        <section className="features">
          <div className="features-inner">
            <h2 className="section-title">What to Expect</h2>
            <div className="features-grid">
              <div className="feature-card">
                <span className="feature-icon">🎮</span>
                <h3>Live Gaming Streams</h3>
                <p>High-energy live sessions — R6 Siege, Tarkov, RPGs, and whatever else is on the radar. Solo or with the squad.</p>
              </div>
              <div className="feature-card">
                <span className="feature-icon">🎵</span>
                <h3>TikTok Highlights</h3>
                <p>The best clips, funniest moments, and most unhinged plays — posted daily to TikTok.</p>
              </div>
              <div className="feature-card">
                <span className="feature-icon">📸</span>
                <h3>Instagram Highlights</h3>
                <p>Behind-the-scenes, stream recaps, and curated gaming moments saved in Instagram highlights.</p>
              </div>
              <div className="feature-card">
                <span className="feature-icon">📺</span>
                <h3>YouTube VODs</h3>
                <p>Missed the stream? Full sessions and edited highlights go up on YouTube so you never miss a moment.</p>
              </div>
              <div className="feature-card">
                <span className="feature-icon">💬</span>
                <h3>Real Community</h3>
                <p>No bots, no fake hype. An active chat and crew of regulars who show up every session.</p>
              </div>
              <div className="feature-card">
                <span className="feature-icon">🎲</span>
                <h3>Variety Chaos</h3>
                <p>No two streams are the same. New game? Let&apos;s run it. Random idea at 11pm? We&apos;re doing it.</p>
              </div>
            </div>
          </div>
        </section>

        {/* ── Legal strip ── */}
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
