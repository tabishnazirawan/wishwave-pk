// ============================================================
// WishWave.pk — SecurityGate Component
// Wish kholne se pehle code enter karna padega
// ============================================================

'use client'

import { useState, useRef } from 'react'

interface Props {
  recipientName: string
  onVerify: (code: string) => Promise<boolean>
}

export default function SecurityGate({ recipientName, onVerify }: Props) {
  const [code, setCode] = useState(['', '', '', '', '', ''])
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')
  const [attempts, setAttempts] = useState(0)
  const inputRefs = useRef<(HTMLInputElement | null)[]>([])

  const handleInput = (index: number, value: string) => {
    const clean = value.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(-1)
    const newCode = [...code]
    newCode[index] = clean
    setCode(newCode)
    setError('')

    if (clean && index < 5) {
      inputRefs.current[index + 1]?.focus()
    }

    // Auto-submit when all 6 filled
    if (clean && index === 5) {
      const fullCode = [...newCode.slice(0, 5), clean].join('')
      if (fullCode.length === 6) handleVerify(fullCode)
    }
  }

  const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === 'Backspace' && !code[index] && index > 0) {
      inputRefs.current[index - 1]?.focus()
    }
  }

  const handleVerify = async (fullCode?: string) => {
    const codeToVerify = fullCode || code.join('')
    if (codeToVerify.length < 6) {
      setError('6-character code enter karo')
      return
    }

    setIsLoading(true)
    setError('')

    try {
      const success = await onVerify(codeToVerify)
      if (!success) {
        setAttempts(prev => prev + 1)
        setError(attempts >= 2
          ? 'Zyada galat attempts — sender se code check karo'
          : 'Galat code — dobara try karo')
        setCode(['', '', '', '', '', ''])
        inputRefs.current[0]?.focus()
      }
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="security-gate">
      <div className="security-container">
        {/* Icon */}
        <div className="security-icon">🔐</div>

        {/* Title */}
        <h1 className="security-title">
          {recipientName} ke liye<br />
          <span className="gradient-text">Ek Special Surprise</span>
        </h1>

        <p className="security-desc">
          Sender ne tumhare liye kuch special banaya hai 💜<br />
          Unlock karne ke liye security code enter karo
        </p>

        {/* Code inputs */}
        <div className="security-code-section">
          <label className="security-label">Security Code</label>
          <div className="code-inputs">
            {code.map((char, i) => (
              <input
                key={i}
                ref={el => { inputRefs.current[i] = el }}
                className={`code-input ${error ? 'error' : ''}`}
                type="text"
                maxLength={1}
                value={char}
                onChange={e => handleInput(i, e.target.value)}
                onKeyDown={e => handleKeyDown(i, e)}
                placeholder="•"
                autoComplete="off"
                autoFocus={i === 0}
              />
            ))}
          </div>

          {/* Error message */}
          {error && <p className="code-error">❌ {error}</p>}
        </div>

        {/* Submit button */}
        <button
          className="btn-primary btn-unlock"
          onClick={() => handleVerify()}
          disabled={isLoading || code.join('').length < 6}
          type="button"
        >
          {isLoading ? (
            <span className="btn-loading">
              <span className="typing-dot" />
              <span className="typing-dot" />
              <span className="typing-dot" />
            </span>
          ) : (
            '✨ Wish Unlock Karo'
          )}
        </button>

        <p className="security-hint">
          💡 Code tumhare sender ne WhatsApp pe bheja hoga
        </p>

        {/* WishWave brand */}
        <div className="security-brand">Made with 💜 WishWave.pk</div>
      </div>
    </div>
  )
}
