// ============================================================
// WishWave.pk — Step 5: Security Code Setup
// ============================================================

'use client'

import { useRef } from 'react'
import { generateSecurityCode } from '../../lib/utils'

interface Props {
  securityCode: string
  midnightSurprise: boolean
  onCodeChange: (code: string) => void
  onToggleMidnight: () => void
  onNext: () => void
  onBack: () => void
}

export default function Step5_Security({
  securityCode, midnightSurprise, onCodeChange, onToggleMidnight, onNext, onBack
}: Props) {
  // 6 individual input refs
  const inputRefs = useRef<(HTMLInputElement | null)[]>([])
  const chars = securityCode.split('')

  const handleInput = (index: number, value: string) => {
    // Only alphanumeric, remove confusing chars
    const clean = value.toUpperCase().replace(/[0OI1]/g, '').slice(-1)
    const newChars = [...chars]
    newChars[index] = clean

    // Pad to 6
    while (newChars.length < 6) newChars.push('')
    onCodeChange(newChars.join(''))

    // Next input pe focus
    if (clean && index < 5) {
      inputRefs.current[index + 1]?.focus()
    }
  }

  const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === 'Backspace' && !chars[index] && index > 0) {
      inputRefs.current[index - 1]?.focus()
    }
  }

  const handleAutoGenerate = () => {
    const code = generateSecurityCode()
    onCodeChange(code)
    inputRefs.current[0]?.focus()
  }

  const isValid = securityCode.replace(/\s/g, '').length === 6

  return (
    <div className="form-step">
      <div className="step-indicator">Step <span>5 / 6</span></div>
      <h3 className="step-title">Security set karo 🔐</h3>
      <p className="step-desc">
        6-character code — recipient isi se wish unlock kar sakein ge
      </p>

      {/* Code inputs */}
      <div className="code-input-section">
        <label className="form-label">Security Code (WhatsApp pe share karna hoga)</label>
        <div className="code-inputs">
          {Array.from({ length: 6 }).map((_, i) => (
            <input
              key={i}
              ref={el => { inputRefs.current[i] = el }}
              className="code-input"
              type="text"
              maxLength={1}
              value={chars[i] || ''}
              onChange={e => handleInput(i, e.target.value)}
              onKeyDown={e => handleKeyDown(i, e)}
              placeholder="•"
              autoComplete="off"
            />
          ))}
        </div>
        <button
          className="auto-generate-btn"
          onClick={handleAutoGenerate}
          type="button"
        >
          🎲 Auto-generate code
        </button>
        <p className="code-hint">
          Hint: 0, O, I, 1 allowed nahi — confusion se bachne ke liye
        </p>
      </div>

      {/* Midnight toggle */}
      <div className="toggle-card">
        <div className="toggle-info">
          <h4>🌙 Midnight Surprise</h4>
          <p>Link aaj raat 12:00 AM tak locked rahega — exactly birthday par khulega</p>
        </div>
        <button
          className={`toggle ${midnightSurprise ? 'on' : ''}`}
          onClick={onToggleMidnight}
          type="button"
          aria-label="Toggle midnight surprise"
        />
      </div>

      {midnightSurprise && (
        <div className="midnight-info">
          🌙 Wish aaj raat <strong>12:00 AM</strong> par unlock hogi — perfect birthday surprise!
        </div>
      )}

      <div className="form-nav">
        <button className="btn-back" onClick={onBack} type="button">← Back</button>
        <button
          className="btn-next"
          onClick={onNext}
          disabled={!isValid}
          type="button"
        >
          Next: Preview →
        </button>
      </div>
    </div>
  )
}
