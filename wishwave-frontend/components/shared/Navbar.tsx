// ============================================================
// WishWave.pk — Navbar Component
// ============================================================

'use client'

import Link from 'next/link'

export default function Navbar() {
  return (
    <nav className="navbar">
      <Link href="/" className="logo">
        Wish<span>Wave</span>.pk
      </Link>
      <div className="nav-right">
        <span className="nav-badge">BETA</span>
        <Link href="/create" className="btn-primary btn-sm">
          🎂 Create Wish
        </Link>
      </div>
    </nav>
  )
}
