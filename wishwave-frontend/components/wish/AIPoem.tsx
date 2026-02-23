// ============================================================
// WishWave.pk — AIPoem Component
// Generated poem ko beautiful format mein dikhao
// ============================================================

'use client'

import { useState } from 'react'

interface Props {
  poem: string
  recipientName: string
}

export default function AIPoem({ poem, recipientName }: Props) {
  const [isExpanded, setIsExpanded] = useState(false)

  // Poem ko stanzas mein split karo
  const stanzas = poem.trim().split('\n\n').filter(s => s.trim())
  const showAllStanzas = isExpanded || stanzas.length <= 2

  return (
    <section className="poem-section">
      <div className="poem-container">
        {/* Header */}
        <div className="poem-header">
          <div className="poem-icon">📝</div>
          <h2 className="poem-title">
            A Poem for <span className="gradient-text">{recipientName}</span>
          </h2>
          <div className="poem-by">Written by AI, with love from the heart 💜</div>
        </div>

        {/* Poem text */}
        <div className="poem-text">
          {stanzas.map((stanza, i) => (
            (showAllStanzas || i < 2) && (
              <div
                key={i}
                className="poem-stanza"
                style={{ animationDelay: `${i * 0.3}s` }}
              >
                {stanza.split('\n').map((line, j) => (
                  <p key={j} className="poem-line">{line}</p>
                ))}
              </div>
            )
          ))}

          {/* Show more / less */}
          {stanzas.length > 2 && (
            <button
              className="poem-toggle"
              onClick={() => setIsExpanded(!isExpanded)}
              type="button"
            >
              {isExpanded ? '↑ Less dikhao' : '↓ Puri poem dekho'}
            </button>
          )}
        </div>

        {/* Decorative elements */}
        <div className="poem-decoration" aria-hidden>
          <span>✨</span>
          <span>💜</span>
          <span>✨</span>
        </div>
      </div>
    </section>
  )
}
