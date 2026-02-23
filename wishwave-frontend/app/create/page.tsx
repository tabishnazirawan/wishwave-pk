// ============================================================
// WishWave.pk — Create Wish Page
// Multi-step wish creation form
// ============================================================

'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import toast from 'react-hot-toast'
import Navbar from '../../components/shared/Navbar'
import Step1_Relationship from '../../components/creator/Step1_Relationship'
import Step2_Details from '../../components/creator/Step2_Details'
import Step3_Photos from '../../components/creator/Step3_Photos'
import Step4_Music from '../../components/creator/Step4_Music'
import Step5_Security from '../../components/creator/Step5_Security'
import Step6_Preview from '../../components/creator/Step6_Preview'
import { useWish } from '../../hooks/useWish'
import { generatePoem } from '../../lib/ai'
import type { WishFormState, RelationshipType, MusicTrack, PoemTone } from '../../lib/types'

// ✅ UploadedPhoto type
interface UploadedPhoto {
  file: File
  previewUrl: string
}

const TOTAL_STEPS = 6

const initialState: WishFormState = {
  step: 1,
  relationship: null,
  recipient_name: '',
  creator_name: '',
  personal_details: '',
  poem_tone: 'romantic',
  selected_photos: [],
  music_track: 'soft-birthday',
  security_code: '',
  midnight_surprise: false,
}

export default function CreatePage() {
  const router = useRouter()
  const { createWish, isLoading } = useWish()
  const [form, setForm] = useState<WishFormState>(initialState)
  const [isGenerating, setIsGenerating] = useState(false)

  // ✅ Uploaded photos ka alag state
  const [uploadedPhotos, setUploadedPhotos] = useState<UploadedPhoto[]>([])

  const update = (updates: Partial<WishFormState>) => {
    setForm(prev => ({ ...prev, ...updates }))
  }

  const nextStep = () => {
    if (form.step < TOTAL_STEPS) {
      update({ step: form.step + 1 })
      window.scrollTo(0, 0)
    }
  }

  const prevStep = () => {
    if (form.step > 1) {
      update({ step: form.step - 1 })
      window.scrollTo(0, 0)
    }
  }

  const handleCreateWish = async () => {
    if (!form.relationship || !form.recipient_name || !form.security_code) {
      toast.error('Sab required fields fill karo!')
      return
    }

    setIsGenerating(true)

    try {
      const poemResult = await generatePoem(
        form.relationship as RelationshipType,
        form.recipient_name,
        form.personal_details,
        form.poem_tone as PoemTone
      )

      // ✅ Uploaded photos se URLs banao
      const photos = uploadedPhotos.map((photo, order) => ({
        photo_url: photo.previewUrl,
        quote_text: '',
        display_order: order,
        is_custom: true,
      }))

      const result = await createWish({
        recipient_name: form.recipient_name,
        creator_name: form.creator_name || undefined,
        relationship_type: form.relationship as RelationshipType,
        security_code: form.security_code,
        poem_tone: form.poem_tone as PoemTone,
        personal_details: form.personal_details || undefined,
        music_track: form.music_track as MusicTrack,
        midnight_surprise: form.midnight_surprise,
        photos,
      })

      if (result) {
        router.push(`/success?id=${result.wish_id}&code=${result.security_code}&name=${encodeURIComponent(form.recipient_name)}`)
      } else {
        toast.error('Wish create karne mein error — please retry')
      }

    } catch (err) {
      toast.error('Kuch gadbad ho gayi — please try again')
      console.error(err)
    } finally {
      setIsGenerating(false)
    }
  }

  const ProgressBar = () => (
    <div className="progress-container">
      <div className="progress-bar">
        {Array.from({ length: TOTAL_STEPS }).map((_, i) => (
          <div
            key={i}
            className={`progress-step ${
              i + 1 < form.step ? 'done' :
              i + 1 === form.step ? 'active' : ''
            }`}
          />
        ))}
      </div>
      <div className="progress-label">Step {form.step} of {TOTAL_STEPS}</div>
    </div>
  )

  if (isGenerating || isLoading) {
    return (
      <div className="generating-page">
        <Navbar />
        <div className="generating-content">
          <div className="generating-icon">✨</div>
          <h2>AI poem likh raha hai...</h2>
          <p>Claude AI tumhara wish personalize kar raha hai</p>
          <div className="typing-dots">
            <div className="typing-dot" />
            <div className="typing-dot" />
            <div className="typing-dot" />
          </div>
          <p className="generating-note">Ye 10-15 seconds lega — please wait karo</p>
        </div>
      </div>
    )
  }

  return (
    <>
      <Navbar />
      <main className="create-page">
        <div className="create-container">
          <div className="create-header">
            <h1>Create Your Wish 🎂</h1>
            <p>5 simple steps — less than 3 minutes</p>
          </div>

          <div className="form-card">
            <ProgressBar />

            {/* Step 1 */}
            {form.step === 1 && (
              <Step1_Relationship
                selected={form.relationship}
                onSelect={(rel) => update({ relationship: rel })}
                onNext={nextStep}
              />
            )}

            {/* Step 2 */}
            {form.step === 2 && (
              <Step2_Details
                recipientName={form.recipient_name}
                creatorName={form.creator_name}
                personalDetails={form.personal_details}
                poemTone={form.poem_tone}
                onChange={(field, val) => update({ [field]: val } as any)}
                onNext={nextStep}
                onBack={prevStep}
              />
            )}

            {/* Step 3 — ✅ naye props pass ho rahe hain */}
            {form.step === 3 && (
              <Step3_Photos
                relationship={form.relationship!}
                uploadedPhotos={uploadedPhotos}
                onAddPhotos={(newPhotos) =>
                  setUploadedPhotos(prev => [...prev, ...newPhotos])
                }
                onRemovePhoto={(index) =>
                  setUploadedPhotos(prev => prev.filter((_, i) => i !== index))
                }
                onNext={nextStep}
                onBack={prevStep}
              />
            )}

            {/* Step 4 */}
            {form.step === 4 && (
              <Step4_Music
                selected={form.music_track}
                onSelect={(track) => update({ music_track: track })}
                onNext={nextStep}
                onBack={prevStep}
              />
            )}

            {/* Step 5 */}
            {form.step === 5 && (
              <Step5_Security
                securityCode={form.security_code}
                midnightSurprise={form.midnight_surprise}
                onCodeChange={(code) => update({ security_code: code })}
                onToggleMidnight={() => update({ midnight_surprise: !form.midnight_surprise })}
                onNext={nextStep}
                onBack={prevStep}
              />
            )}

            {/* Step 6 */}
            {form.step === 6 && (
              <Step6_Preview
                form={form}
                onCreate={handleCreateWish}
                onBack={prevStep}
              />
            )}
          </div>
        </div>
      </main>
    </>
  )
}