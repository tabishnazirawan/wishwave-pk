// ============================================================
// WishWave.pk — Step 2: Recipient Details
// ============================================================

interface Props {
  recipientName: string
  creatorName: string
  personalDetails: string
  poemTone: string
  onChange: (field: string, value: string) => void
  onNext: () => void
  onBack: () => void
}

const TONES = [
  { value: 'romantic',   label: '💕 Romantic' },
  { value: 'emotional',  label: '💧 Emotional & Deep' },
  { value: 'funny',      label: '😄 Funny & Light' },
  { value: 'respectful', label: '🙏 Respectful & Warm' },
]

export default function Step2_Details({
  recipientName, creatorName, personalDetails, poemTone, onChange, onNext, onBack
}: Props) {
  const isValid = recipientName.trim().length > 0 && creatorName.trim().length > 0

  return (
    <div className="form-step">
      <div className="step-indicator">Step <span>2 / 6</span></div>
      <h3 className="step-title">Unka naam kya hai? 💌</h3>
      <p className="step-desc">
        Yeh details AI poem mein use hongi — jitna zyada batao utna personal poem
      </p>

      {/* Recipient name */}
      <div className="form-group">
        <label className="form-label">Recipient ka naam *</label>
        <input
          className="form-input"
          type="text"
          placeholder="e.g. Ayesha, Bilal, Ammi..."
          value={recipientName}
          onChange={e => onChange('recipient_name', e.target.value)}
          maxLength={50}
          required
        />
      </div>

      {/* Creator name */}
      <div className="form-group">
        <label className="form-label">Tumhara naam (sender) *</label>
        <input
          className="form-input"
          type="text"
          placeholder="e.g. Ahmed, Sana, Bhai..."
          value={creatorName}
          onChange={e => onChange('creator_name', e.target.value)}
          maxLength={50}
          required
        />
      </div>

      {/* Personal details */}
      <div className="form-group">
        <label className="form-label">
          Kuch special batao (optional) 
          <span style={{ color: 'var(--purple)', fontSize: '0.75rem', marginLeft: '0.5rem' }}>
            — poem aur personal banta hai
          </span>
        </label>
        <textarea
          className="form-textarea"
          placeholder="e.g. Unhe chai bohot pasand hai, hum 5 saal se dost hain, woh doctor hain, unka favorite color yellow hai..."
          value={personalDetails}
          onChange={e => onChange('personal_details', e.target.value)}
          maxLength={300}
        />
        <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
          {personalDetails.length}/300
        </span>
      </div>

      {/* Poem tone */}
      <div className="form-group">
        <label className="form-label">Poem ka tone</label>
        <select
          className="form-input"
          value={poemTone}
          onChange={e => onChange('poem_tone', e.target.value)}
        >
          {TONES.map(t => (
            <option key={t.value} value={t.value}>{t.label}</option>
          ))}
        </select>
      </div>

      <div className="form-nav">
        <button className="btn-back" onClick={onBack} type="button">← Back</button>
        <button
          className="btn-next"
          onClick={onNext}
          disabled={!isValid}
          type="button"
        >
          Next: Photos →
        </button>
      </div>
    </div>
  )
}
