// ============================================================
// WishWave.pk — Homepage
// Landing page — hero, features, pricing
// ============================================================

import Link from 'next/link'
import { APP_CONFIG } from '../lib/constants'
import Navbar from '../components/shared/Navbar'
import Footer from '../components/shared/Footer'

export default function HomePage() {
  const relationships = [
    { emoji: '💕', label: 'Girlfriend' },
    { emoji: '💙', label: 'Boyfriend' },
    { emoji: '🤱', label: 'Mother' },
    { emoji: '👨', label: 'Father' },
    { emoji: '👭', label: 'Sister' },
    { emoji: '👬', label: 'Brother' },
    { emoji: '💍', label: 'Husband' },
    { emoji: '👸', label: 'Wife' },
    { emoji: '🤝', label: 'Best Friend' },
  ]

  const features = [
    { icon: '🤖', title: 'AI Birthday Poem', desc: 'Personalized poem powered by Claude AI — made specially for your loved one', badge: 'FREE', badgeColor: 'green' },
    { icon: '📸', title: 'Photo Slideshow', desc: 'Apni 5 photos upload karo with heartfelt quotes — cinematic transitions ke saath', badge: 'FREE', badgeColor: 'green' },
    { icon: '🎵', title: 'Background Music', desc: '4 royalty-free tracks — romantic, emotional, party, soft', badge: 'FREE', badgeColor: 'green' },
    { icon: '🔐', title: 'Security Code', desc: 'Only the recipient can open it — your surprise stays secret', badge: 'FREE', badgeColor: 'green' },
    { icon: '🌙', title: 'Midnight Surprise', desc: 'Link stays locked until 12:00 AM — opens exactly at midnight on their birthday', badge: 'FREE', badgeColor: 'green' },
    { icon: '👥', title: 'Group Wishes', desc: 'Friends can add their own messages too — one link, lots of love', badge: 'FREE', badgeColor: 'green' },
    { icon: '📤', title: 'More Photos', desc: 'Upload up to 10 photos — more memories, more special', badge: 'Rs. 50', badgeColor: 'gold' },
    { icon: '✨', title: 'No Watermark', desc: 'Remove the WishWave badge — make it purely yours', badge: 'Rs. 50', badgeColor: 'gold' },
  ]

  return (
    <>
      <Navbar />
      <main>
        {/* ===== HERO ===== */}
        <section className="hero-section">
          <div className="hero-content">
            <div className="eyebrow">✨ Pakistan's #1 AI Birthday Platform</div>
            <h1>
              Birthday Surprises
              <span className="gradient-text"> That Touch the Heart</span>
            </h1>
            <p className="subtitle">
              AI-powered, personalized birthday wishes with photos, poetry, music & midnight surprises — shared in one magical link.
            </p>
            <div className="cta-group">
              <Link href="/create" className="btn-primary">
                🎂 Create Free Wish
              </Link>
              <Link href="/wish/demo" className="btn-secondary">
                👁️ See Example
              </Link>
            </div>

            {/* Stats */}
            <div className="stats-row">
              {[
                { num: '9+', label: 'Relationships' },
                { num: 'AI', label: 'Powered Poems' },
                { num: 'Rs. 0', label: 'Free Tier' },
              ].map(s => (
                <div key={s.label} className="stat-card">
                  <div className="stat-number gradient-text">{s.num}</div>
                  <div className="stat-label">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ===== SCROLLING PILLS ===== */}
        <section className="pills-section">
          <div className="pills-track">
            {[...relationships, ...relationships].map((r, i) => (
              <div key={i} className="rel-pill">
                {r.emoji} {r.label}
              </div>
            ))}
          </div>
        </section>

        {/* ===== FEATURES ===== */}
        <section className="features-section">
          <h2 className="section-title">Everything you need in one wish</h2>
          <p className="section-sub">Just share the link — WishWave handles the rest</p>
          <div className="features-grid">
            {features.map((f, i) => (
              <div key={i} className="feature-card">
                <span className="feature-icon">{f.icon}</span>
                <h3>{f.title}</h3>
                <p>{f.desc}</p>
                <span className={`badge badge-${f.badgeColor}`}>{f.badge}</span>
              </div>
            ))}
          </div>
        </section>

        {/* ===== PRICING ===== */}
        <section className="pricing-section">
          <h2 className="section-title">Simple Pricing</h2>
          <p className="section-sub">Expressing your feelings shouldn't be expensive</p>
          <div className="pricing-grid">
            {/* Free tier */}
            <div className="pricing-card">
              <div className="tier-label">Free Forever</div>
              <div className="price">Rs. 0 <span>/ wish</span></div>
              <ul className="price-features">
                {[
                  'AI-generated poem',
                  'Apni 5 photos upload karo',
                  '5 fixed heartfelt quotes',
                  '4 music tracks',
                  'Security code lock',
                  'Midnight surprise',
                  'Group messages',
                  'WhatsApp share',
                ].map(f => (
                  <li key={f}>{f}</li>
                ))}
                <li className="no">10 photos (5 se zyada)</li>
                <li className="no">No watermark</li>
              </ul>
              <Link href="/create" className="btn-primary" style={{ display: 'block', textAlign: 'center' }}>
                Start Free
              </Link>
            </div>

            {/* Premium tier */}
            <div className="pricing-card featured">
              <div className="tier-label">Premium</div>
              <div className="price">Rs. 100 <span>/ wish</span></div>
              <ul className="price-features">
                {[
                  'Everything in Free',
                  '10 photos upload karo',
                  'Custom quotes likhо',
                  'No WishWave watermark',
                  'Instagram story format',
                  'Longer AI poem',
                  'Priority generation',
                  'JazzCash / Easypaisa',
                ].map(f => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
              <Link href="/create" className="btn-primary" style={{ display: 'block', textAlign: 'center' }}>
                Get Premium
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}