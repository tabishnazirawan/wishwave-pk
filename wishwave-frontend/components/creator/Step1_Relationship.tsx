// ============================================================
// WishWave.pk — Step 1: Relationship Selector
// ============================================================

import type { RelationshipType } from '../../lib/types'
import { RELATIONSHIPS } from '../../lib/constants'

interface Props {
  selected: RelationshipType | null
  onSelect: (rel: RelationshipType) => void
  onNext: () => void
}

export default function Step1_Relationship({ selected, onSelect, onNext }: Props) {
  return (
    <div className="form-step">
      <div className="step-indicator">Step <span>1 / 6</span></div>
      <h3 className="step-title">Kaun hai woh? 💭</h3>
      <p className="step-desc">
        Relationship choose karo — AI usi ke hisaab se personal poem likhega
      </p>

      <div className="relationship-grid">
        {RELATIONSHIPS.map((rel) => (
          <button
            key={rel.type}
            className={`rel-option ${selected === rel.type ? 'selected' : ''}`}
            onClick={() => onSelect(rel.type)}
            type="button"
            aria-label={`Select ${rel.label}`}
          >
            <span className="rel-emoji">{rel.emoji}</span>
            <span className="rel-label">{rel.label}</span>
          </button>
        ))}
      </div>

      <div className="form-nav">
        <button
          className="btn-next"
          onClick={onNext}
          disabled={!selected}
          type="button"
        >
          Next: Unka Naam →
        </button>
      </div>
    </div>
  )
}
