// ============================================================
// WishWave.pk — Step 4: Music Selection
// ============================================================

import type { MusicTrack } from '../../lib/types'
import { MUSIC_TRACKS } from '../../lib/constants'

interface Props {
  selected: MusicTrack
  onSelect: (track: MusicTrack) => void
  onNext: () => void
  onBack: () => void
}

export default function Step4_Music({ selected, onSelect, onNext, onBack }: Props) {
  return (
    <div className="form-step">
      <div className="step-indicator">Step <span>4 / 6</span></div>
      <h3 className="step-title">Music choose karo 🎵</h3>
      <p className="step-desc">
        Background music jo wish kholne par automatically baje
      </p>

      <div className="music-grid">
        {MUSIC_TRACKS.map(track => (
          <button
            key={track.id}
            className={`music-option ${selected === track.id ? 'selected' : ''}`}
            onClick={() => onSelect(track.id)}
            type="button"
          >
            <div className="music-icon-box">{track.emoji}</div>
            <div className="music-info">
              <div className="music-name">{track.name}</div>
              <div className="music-mood">{track.mood}</div>
            </div>
            {selected === track.id && (
              <div className="music-selected-icon">✓</div>
            )}
          </button>
        ))}
      </div>

      <div className="music-note">
        🎵 Music automatically baje ga jab recipient wish khole ga
      </div>

      <div className="form-nav">
        <button className="btn-back" onClick={onBack} type="button">← Back</button>
        <button className="btn-next" onClick={onNext} type="button">
          Next: Security →
        </button>
      </div>
    </div>
  )
}
