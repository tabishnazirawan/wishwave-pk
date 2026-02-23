// ============================================================
// WishWave.pk — Step 3: Photo Upload (Free Version)
// ============================================================

import { useRef } from 'react'
import type { RelationshipType } from '../../lib/types'
import { getRelationshipInfo } from '../../lib/constants'

interface UploadedPhoto {
  file: File
  previewUrl: string
}

interface Props {
  relationship: RelationshipType
  uploadedPhotos?: UploadedPhoto[]
  onAddPhotos: (photos: UploadedPhoto[]) => void
  onRemovePhoto: (index: number) => void
  onNext: () => void
  onBack: () => void
}

const MAX_PHOTOS = 5

export default function Step3_Photos({
  relationship,
  uploadedPhotos = [],
  onAddPhotos,
  onRemovePhoto,
  onNext,
  onBack,
}: Props) {
  const relInfo = getRelationshipInfo(relationship)
  const fixedQuotes = relInfo.quotes

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const files = Array.from(e.target.files || [])
    const remaining = MAX_PHOTOS - uploadedPhotos.length
    const toAdd = files.slice(0, remaining)
    const newPhotos: UploadedPhoto[] = toAdd.map(file => ({
      file,
      previewUrl: URL.createObjectURL(file),
    }))
    onAddPhotos(newPhotos)
    e.target.value = ''
  }

  const isFull = uploadedPhotos.length >= MAX_PHOTOS
  const canGoNext = uploadedPhotos.length > 0

  return (
    <div className="form-step">
      <div className="step-indicator">Step <span>3 / 6</span></div>
      <h3 className="step-title">Apni photos upload karo 📸</h3>
      <p className="step-desc">
        5 photos upload karo — slideshow mein heartfelt quotes ke saath dikhenge
      </p>

      {/* ✅ Hidden input — label se linked, click guaranteed */}
      <input
        id="photo-upload-input"
        type="file"
        accept="image/jpeg,image/png,image/webp"
        multiple
        disabled={isFull}
        style={{ display: 'none' }}
        onChange={handleFileChange}
      />

      {/* ✅ label use kiya div ki jagah — natively input open karta hai */}
      <label
        htmlFor="photo-upload-input"
        className={`upload-area ${isFull ? 'upload-area--full' : ''}`}
        style={{ display: 'block', cursor: isFull ? 'default' : 'pointer' }}
      >
        {isFull ? (
          <div className="upload-area__done">
            <span className="upload-area__icon">✅</span>
            <p>5/5 photos upload ho gayi!</p>
          </div>
        ) : (
          <div className="upload-area__prompt">
            <span className="upload-area__icon">📁</span>
            <p>Click karke photos select karo</p>
            <span className="upload-area__hint">JPG, PNG, WEBP — max 500KB per photo</span>
          </div>
        )}
      </label>

      {/* Photo Previews + Empty Slots */}
      <div className="photo-preview-grid" style={{ marginTop: '1rem' }}>
        {uploadedPhotos.map((photo, i) => (
          <div key={i} className="photo-preview-item">
            <img
              src={photo.previewUrl}
              alt={`Photo ${i + 1}`}
              className="photo-preview-img"
            />
            <div className="photo-preview-quote-badge">💬 {i + 1}</div>
            <button
              className="photo-preview-remove"
              onClick={() => onRemovePhoto(i)}
              type="button"
              aria-label={`Photo ${i + 1} hatao`}
            >
              ✕
            </button>
          </div>
        ))}

        {/* Empty slots bhi label hain — click karega upload */}
        {Array.from({ length: MAX_PHOTOS - uploadedPhotos.length }).map((_, i) => (
          <label
            key={`empty-${i}`}
            htmlFor="photo-upload-input"
            className="photo-preview-item photo-preview-item--empty"
            style={{ cursor: 'pointer' }}
          >
            <span>+</span>
          </label>
        ))}
      </div>

      {/* Count */}
      <div className="photo-meta" style={{ marginTop: '0.75rem' }}>
        <span className="photo-count">
          <span style={{ color: 'var(--purple)', fontWeight: 600 }}>
            {uploadedPhotos.length}
          </span>/{MAX_PHOTOS} photos
        </span>
        <span className="photo-paid-hint">🔒 Quotes auto — relationship se</span>
      </div>

      {/* Fixed Quotes Preview */}
      <div className="quotes-preview-section">
        <h4 className="quotes-preview-title">📋 Tumhare slideshow ke quotes:</h4>
        <div className="quotes-list">
          {fixedQuotes.map((quote, i) => (
            <div key={i} className="quote-list-item">
              <span className="quote-list-num">
                {uploadedPhotos[i] ? '📸' : `${i + 1}.`}
              </span>
              <span className="quote-list-text">&quot;{quote}&quot;</span>
            </div>
          ))}
        </div>
        <p className="quotes-fixed-note">
          ✨ Ye quotes tumhari photos ke saath automatically dikhenge
        </p>
      </div>

      <div className="form-nav">
        <button className="btn-back" onClick={onBack} type="button">← Back</button>
        <button
          className="btn-next"
          onClick={onNext}
          type="button"
          disabled={!canGoNext}
          style={{ opacity: canGoNext ? 1 : 0.5, cursor: canGoNext ? 'pointer' : 'not-allowed' }}
        >
          Next: Music →
        </button>
      </div>
    </div>
  )
}