// ============================================================
// WishWave.pk — Success Page
// Wish create hone ke baad — share options
// URL: /success?id=xxx&code=xxx&name=xxx
// ============================================================

'use client'

import { useEffect, useState } from 'react'
import { useSearchParams } from 'next/navigation'
import Link from 'next/link'
import toast from 'react-hot-toast'
import { getWishUrl, getWhatsAppShareUrl, copyToClipboard } from '../../lib/utils'
import { getWhatsAppMessage } from '../../lib/constants'

export default function SuccessPage() {
  const params = useSearchParams()
  const wishId = params.get('id') || ''
  const securityCode = params.get('code') || ''
  const recipientName = params.get('name') || 'Someone Special'
  const senderName = params.get('sender') || ''

  const wishUrl = getWishUrl(wishId)
  const [confettiDone, setConfettiDone] = useState(false)

  // Confetti animation on mount
  useEffect(() => {
    launchConfetti()
    const timer = setTimeout(() => setConfettiDone(true), 4000)
    return () => clearTimeout(timer)
  }, [])

  const handleCopy = async () => {
    await copyToClipboard(wishUrl)
    toast.success('Link copy ho gaya! 🎉')
  }

  const handleWhatsApp = () => {
    const msg = getWhatsAppMessage(recipientName, senderName || 'Tumhara dost', wishUrl, securityCode)
    window.open(getWhatsAppShareUrl(msg), '_blank')
  }

  return (
    <div className="success-page">
      {/* Confetti canvas */}
      <canvas id="confetti-canvas" style={{ position: 'fixed', top: 0, left: 0, zIndex: 9999, pointerEvents: 'none', width: '100%', height: '100%' }} />

      <div className="success-container">
        {/* Success icon */}
        <div className="success-icon animate-bounce">🎉</div>
        <h1 className="success-title">Wish Ban Gayi!</h1>
        <p className="success-sub">Ab share karo — unka birthday magical ho jaega ✨</p>

        {/* Security code display */}
        <div className="code-display-card">
          <div className="code-label">🔐 Security Code (recipient ko batao)</div>
          <div className="code-value">{securityCode}</div>
          <div className="code-hint">Yeh code recipient ko WhatsApp pe bhejo</div>
        </div>

        {/* Wish link */}
        <div className="link-card">
          <div className="link-label">🔗 Wish Link</div>
          <div className="link-row">
            <div className="link-url">{wishUrl}</div>
            <button className="copy-btn" onClick={handleCopy}>Copy</button>
          </div>
        </div>

        {/* Share buttons */}
        <div className="share-section">
          <button className="btn-whatsapp" onClick={handleWhatsApp}>
            📲 Share on WhatsApp
          </button>

          <button className="btn-secondary" onClick={handleCopy}>
            🔗 Copy Link
          </button>

          <Link href="/create" className="btn-ghost">
            🎂 Create Another Wish
          </Link>
        </div>

        {/* Preview link */}
        <div className="preview-hint">
          <Link href={`/wish/${wishId}`} target="_blank" className="preview-link">
            👁️ Apni wish preview karo →
          </Link>
        </div>

        {/* Footer note */}
        <p className="expire-note">
          ⏰ Yeh link 30 din baad expire ho ga &nbsp;•&nbsp; Made with 💜 WishWave.pk
        </p>
      </div>
    </div>
  )
}

// Simple confetti launcher
function launchConfetti() {
  const canvas = document.getElementById('confetti-canvas') as HTMLCanvasElement
  if (!canvas) return
  const ctx = canvas.getContext('2d')
  if (!ctx) return

  canvas.width = window.innerWidth
  canvas.height = window.innerHeight

  const pieces: any[] = []
  const colors = ['#7C4DFF', '#E040FB', '#FFD700', '#00C864', '#FF6B9D']

  for (let i = 0; i < 120; i++) {
    pieces.push({
      x: Math.random() * canvas.width,
      y: -10,
      r: Math.random() * 8 + 4,
      color: colors[Math.floor(Math.random() * colors.length)],
      speedY: Math.random() * 3 + 2,
      speedX: (Math.random() - 0.5) * 2,
      rotation: Math.random() * 360,
      rotSpeed: (Math.random() - 0.5) * 5,
    })
  }

  let frame = 0
  const animate = () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height)
    pieces.forEach(p => {
      ctx.save()
      ctx.translate(p.x, p.y)
      ctx.rotate((p.rotation * Math.PI) / 180)
      ctx.fillStyle = p.color
      ctx.fillRect(-p.r / 2, -p.r / 2, p.r, p.r * 0.5)
      ctx.restore()

      p.y += p.speedY
      p.x += p.speedX
      p.rotation += p.rotSpeed
    })

    frame++
    if (frame < 200) requestAnimationFrame(animate)
    else ctx.clearRect(0, 0, canvas.width, canvas.height)
  }

  animate()
}
