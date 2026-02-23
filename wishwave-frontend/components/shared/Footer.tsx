// ============================================================
// WishWave.pk — Footer Component
// ============================================================

import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-logo">Wish<span>Wave</span>.pk</div>
      <p className="footer-tagline">Birthday surprises jo dil choo jayein 💜</p>
      <div className="footer-links">
        <Link href="/create">Create Wish</Link>
        <Link href="/privacy">Privacy</Link>
        <Link href="/contact">Contact</Link>
      </div>
      <p className="footer-copy">
        Made with 💜 in Pakistan &nbsp;•&nbsp; © 2024 WishWave.pk
      </p>
    </footer>
  )
}
