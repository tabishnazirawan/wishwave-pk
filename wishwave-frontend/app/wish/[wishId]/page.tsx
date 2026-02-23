// ============================================================
// WishWave.pk — Wish Display Page
// Shareable wish link — security gate → slideshow → poem
// URL: /wish/[wishId]
// ============================================================

'use client'

import { useEffect, useState } from 'react'
import { useParams } from 'next/navigation'
import { useWish } from '../../../hooks/useWish'
import { useCountdown } from '../../../hooks/useCountdown'
import SecurityGate from '../../../components/wish/SecurityGate'
import MidnightLock from '../../../components/wish/MidnightLock'
import PhotoSlideshow from '../../../components/wish/PhotoSlideshow'
import AIPoem from '../../../components/wish/AIPoem'
import GroupMessages from '../../../components/wish/GroupMessages'
import MusicPlayer from '../../../components/wish/MusicPlayer'
import WatermarkBadge from '../../../components/wish/WatermarkBadge'
import LoadingSpinner from '../../../components/shared/LoadingSpinner'
import { incrementViewCount } from '../../../lib/supabase'
import { isWishLocked } from '../../../lib/utils'

export default function WishPage() {
  const params = useParams()
  const wishId = params.wishId as string

  const { wish, photos, messages, isLoading, isVerified, error, loadWish, verifyCode } = useWish()
  const [securityPassed, setSecurityPassed] = useState(false)

  // Countdown timer (midnight lock ke liye)
  const countdown = useCountdown(wish?.unlock_time || null)

  // Wish load karo
  useEffect(() => {
    if (wishId) {
      loadWish(wishId)
      // View count badao
      incrementViewCount(wishId).catch(console.error)
    }
  }, [wishId, loadWish])

  // ===== LOADING STATE =====
  if (isLoading) {
    return (
      <div className="wish-loading">
        <LoadingSpinner />
        <p>Wish load ho rahi hai...</p>
      </div>
    )
  }

  // ===== ERROR STATE =====
  if (error || !wish) {
    return (
      <div className="wish-error">
        <div className="error-icon">💔</div>
        <h2>Wish Nahi Mili</h2>
        <p>{error || 'Yeh wish expire ho gayi ya exist nahi karti'}</p>
        <a href="/" className="btn-primary">← Home Jao</a>
      </div>
    )
  }

  // ===== SECURITY GATE (agar verified nahi) =====
  if (!securityPassed) {
    return (
      <SecurityGate
        recipientName={wish.recipient_name}
        onVerify={async (code) => {
          const success = await verifyCode(wishId, code)
          if (success) setSecurityPassed(true)
          return success
        }}
      />
    )
  }

  // ===== MIDNIGHT LOCK (agar time nahi hua) =====
  if (wish.is_locked && !countdown.isExpired) {
    return (
      <MidnightLock
        recipientName={wish.recipient_name}
        countdown={countdown}
        unlockTime={wish.unlock_time!}
      />
    )
  }

  // ===== MAIN WISH DISPLAY =====
  return (
    <div className="wish-page wish-page-bg">
      {/* Background Music — auto-play after user interaction */}
      <MusicPlayer track={wish.music_track} />

      {/* Main content */}
      <div className="wish-content">
        {/* Header */}
        <div className="wish-header">
          <div className="wish-greeting">Happy Birthday</div>
          <h1 className="wish-name gradient-text">{wish.recipient_name}</h1>
          <div className="wish-subtext">A special surprise, just for you 💜</div>
        </div>

        {/* Photo Slideshow */}
        {photos.length > 0 && (
          <PhotoSlideshow photos={photos} />
        )}

        {/* AI Poem */}
        {wish.ai_poem && (
          <AIPoem poem={wish.ai_poem} recipientName={wish.recipient_name} />
        )}

        {/* Group Messages */}
        <GroupMessages
          wishId={wishId}
          initialMessages={messages}
        />

        {/* Watermark (free tier pe dikhega) */}
        {!wish.is_paid && <WatermarkBadge />}
      </div>
    </div>
  )
}
