// ============================================================
// WishWave.pk — MidnightLock Component
// Wish abhi locked hai — countdown dikhao
// ============================================================

interface CountdownState {
  hours: string
  minutes: string
  seconds: string
  isExpired: boolean
}

interface Props {
  recipientName: string
  countdown: CountdownState
  unlockTime: string
}

export default function MidnightLock({ recipientName, countdown, unlockTime }: Props) {
  return (
    <div className="midnight-lock wish-page-bg">
      <div className="lock-container">
        {/* Animated moon */}
        <div className="lock-moon animate-float">🌙</div>

        <h1 className="lock-title">
          {recipientName} ka<br />
          <span className="gradient-text">Birthday Surprise</span>
        </h1>

        <p className="lock-desc">
          Yeh surprise abhi locked hai 🔒<br />
          Exactly midnight par khulega...
        </p>

        {/* Countdown timer */}
        <div className="countdown-display">
          <div className="countdown-unit">
            <div className="countdown-number">{countdown.hours}</div>
            <div className="countdown-label">Hours</div>
          </div>
          <div className="countdown-separator">:</div>
          <div className="countdown-unit">
            <div className="countdown-number">{countdown.minutes}</div>
            <div className="countdown-label">Minutes</div>
          </div>
          <div className="countdown-separator">:</div>
          <div className="countdown-unit">
            <div className="countdown-number">{countdown.seconds}</div>
            <div className="countdown-label">Seconds</div>
          </div>
        </div>

        <p className="lock-hint">
          ✨ Jab raat 12 baje — yahi page reload karo
        </p>

        {/* Stars animation */}
        <div className="stars-container" aria-hidden>
          {['⭐','✨','💫','🌟','⭐','✨'].map((s, i) => (
            <span key={i} className="floating-star" style={{
              left: `${15 + i * 14}%`,
              animationDelay: `${i * 0.5}s`,
              animationDuration: `${2 + i * 0.3}s`,
            }}>
              {s}
            </span>
          ))}
        </div>

        <div className="lock-brand">Made with 💜 WishWave.pk</div>
      </div>
    </div>
  )
}
