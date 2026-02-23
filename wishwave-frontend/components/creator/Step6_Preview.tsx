// ============================================================
// WishWave.pk — Step 6: Preview + Create
// ============================================================

import type { WishFormState } from '../../lib/types'
import { MUSIC_TRACKS, RELATIONSHIPS } from '../../lib/constants'

interface Props {
  form: WishFormState
  onCreate: () => void
  onBack: () => void
}

export default function Step6_Preview({ form, onCreate, onBack }: Props) {
  const relInfo = RELATIONSHIPS.find(r => r.type === form.relationship)
  const musicInfo = MUSIC_TRACKS.find(m => m.id === form.music_track)

  const rows = [
    { key: 'Recipient', value: form.recipient_name },
    { key: 'From', value: form.creator_name || '(Not set)' },
    { key: 'Relationship', value: relInfo ? `${relInfo.emoji} ${relInfo.label}` : '—' },
    { key: 'Poem Tone', value: form.poem_tone },
    { key: 'Photos', value: `${form.selected_photos.length} selected` },
    { key: 'Music', value: musicInfo ? `${musicInfo.emoji} ${musicInfo.name}` : '—' },
    { key: 'Security Code', value: form.security_code },
    { key: 'Midnight Surprise', value: form.midnight_surprise ? '🌙 Yes' : 'No' },
    { key: 'Watermark', value: 'WishWave.pk 💜 (Free)' },
  ]

  return (
    <div className="form-step">
      <div className="step-indicator">Step <span>6 / 6</span></div>
      <h3 className="step-title">Sab theek hai? 👀</h3>
      <p className="step-desc">
        Preview check karo — create karne ke baad AI poem generate hogi
      </p>

      {/* Preview table */}
      <div className="preview-card">
        {rows.map(row => (
          <div key={row.key} className="preview-row">
            <span className="preview-key">{row.key}</span>
            <span className="preview-val">{row.value}</span>
          </div>
        ))}
      </div>

      {/* What happens next */}
      <div className="what-next-card">
        <h4>✨ Ab kya hoga?</h4>
        <ol>
          <li>Claude AI tumhari poem likhega (10-15 seconds)</li>
          <li>Unique link generate hoga</li>
          <li>WhatsApp pe share karo + code bhejo</li>
          <li>Recipient birthday par khushiyan manaye!</li>
        </ol>
      </div>

      <div className="form-nav">
        <button className="btn-back" onClick={onBack} type="button">← Back</button>
        <button
          className="btn-next btn-create"
          onClick={onCreate}
          type="button"
        >
          🎂 Create Wish!
        </button>
      </div>
    </div>
  )
}
