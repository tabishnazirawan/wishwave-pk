// ============================================================
// WishWave.pk — PhotoSlideshow Component
// 10 photos — auto-advance every 3 seconds — with quotes
// ============================================================

'use client'

import { useState, useEffect } from 'react'
import type { WishPhoto } from '../../lib/types'

interface Props {
  photos: WishPhoto[]
  autoPlayInterval?: number  // milliseconds — default 4000
}

export default function PhotoSlideshow({ photos, autoPlayInterval = 4000 }: Props) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isAnimating, setIsAnimating] = useState(false)

  // Auto-advance
  useEffect(() => {
    if (photos.length <= 1) return

    const interval = setInterval(() => {
      goToNext()
    }, autoPlayInterval)

    return () => clearInterval(interval)
  }, [photos.length, autoPlayInterval, currentIndex])

  const goToNext = () => {
    setIsAnimating(true)
    setTimeout(() => {
      setCurrentIndex(prev => (prev + 1) % photos.length)
      setIsAnimating(false)
    }, 300)
  }

  const goToPrev = () => {
    setIsAnimating(true)
    setTimeout(() => {
      setCurrentIndex(prev => (prev - 1 + photos.length) % photos.length)
      setIsAnimating(false)
    }, 300)
  }

  const goTo = (index: number) => {
    if (index === currentIndex) return
    setIsAnimating(true)
    setTimeout(() => {
      setCurrentIndex(index)
      setIsAnimating(false)
    }, 300)
  }

  if (!photos.length) return null

  const current = photos[currentIndex]

  return (
    <section className="slideshow-section">
      <div className="slideshow-container">
        {/* Main photo */}
        <div className={`slide ${isAnimating ? 'slide-exit' : 'slide-enter'}`}>
          <div className="slide-photo">
            {/* Real image ya placeholder */}
            {current.is_custom ? (
              <img
                src={current.photo_url}
                alt={`Memory ${currentIndex + 1}`}
                className="slide-img"
              />
            ) : (
              <div className="slide-placeholder">
                {/* Stock photo — emoji placeholder (real photos add hone tak) */}
                <div className="slide-emoji">
                  {['🌸','🌹','💕','🦋','🌙','⭐','🎀','💫','🌺','🪷'][currentIndex % 10]}
                </div>
              </div>
            )}

            {/* Overlay gradient */}
            <div className="slide-overlay" />
          </div>

          {/* Quote */}
          <div className="slide-quote-container">
            <div className="slide-quote-marks">&ldquo;</div>
            <p className="slide-quote">{current.quote_text}</p>
            <div className="slide-quote-marks">&rdquo;</div>
          </div>
        </div>

        {/* Navigation arrows */}
        {photos.length > 1 && (
          <>
            <button className="slide-arrow slide-arrow-left" onClick={goToPrev} aria-label="Previous">
              ‹
            </button>
            <button className="slide-arrow slide-arrow-right" onClick={goToNext} aria-label="Next">
              ›
            </button>
          </>
        )}

        {/* Dot indicators */}
        <div className="slide-dots">
          {photos.map((_, i) => (
            <button
              key={i}
              className={`slide-dot ${i === currentIndex ? 'active' : ''}`}
              onClick={() => goTo(i)}
              aria-label={`Photo ${i + 1}`}
            />
          ))}
        </div>

        {/* Progress bar */}
        <div className="slide-progress">
          <div
            className="slide-progress-bar"
            style={{ animationDuration: `${autoPlayInterval}ms` }}
            key={currentIndex}
          />
        </div>
      </div>
    </section>
  )
}
