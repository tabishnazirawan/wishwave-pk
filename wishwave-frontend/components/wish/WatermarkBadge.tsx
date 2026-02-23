// ============================================================
// WishWave.pk — WatermarkBadge Component
// Free tier pe dikhega — "Made with WishWave.pk"
// ============================================================

import Link from 'next/link'

export default function WatermarkBadge() {
  return (
    <div className="watermark-badge">
      <Link href="/" className="watermark-link" target="_blank">
        <span className="watermark-heart">💜</span>
        <span className="watermark-text">
          Made with <strong>WishWave.pk</strong>
        </span>
      </Link>
    </div>
  )
}
