// ============================================================
// WishWave.pk — AI Service (Frontend)
// Yeh backend API ko call karta hai poem generate karne ke liye
// ============================================================

import type { RelationshipType, PoemTone, GeneratePoemResponse } from './types'
import { POEM_TEMPLATES, GENERIC_POEM_TEMPLATE } from './constants'

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000'

// ============================================================
// Backend se poem generate karo (recommended)
// Backend mein Claude + Gemini + Template fallback hai
// ============================================================
export async function generatePoem(
  relationship: RelationshipType,
  recipientName: string,
  personalDetails: string,
  tone: PoemTone
): Promise<GeneratePoemResponse> {
  try {
    const response = await fetch(`${API_URL}/api/ai/generate-poem`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        relationship,
        recipient_name: recipientName,
        personal_details: personalDetails,
        tone,
      }),
      signal: AbortSignal.timeout(30000),
    })

    if (!response.ok) {
      const text = await response.text()
      console.error("API error body:", text)
      throw new Error(`API error: ${response.status}`)
    }

    return await response.json()

  } catch (error) {
    console.error('Backend poem generation failed:', error)

    const poem =
      POEM_TEMPLATES[relationship] ||
      GENERIC_POEM_TEMPLATE(recipientName)

    return { poem, provider: 'template' }
  }
}
// ============================================================
// Next.js API Route se poem generate karo (alternative)
// Yeh /app/api/generate-poem/route.ts ko call karta hai
// ============================================================
export async function generatePoemViaNextApi(
  relationship: RelationshipType,
  recipientName: string,
  personalDetails: string,
  tone: PoemTone
): Promise<GeneratePoemResponse> {
  try {
    const response = await fetch('/api/generate-poem', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        relationship,
        recipient_name: recipientName,
        personal_details: personalDetails,
        tone,
      }),
    })

    if (!response.ok) throw new Error('Next.js API failed')
    return await response.json()

  } catch {
    const poem = POEM_TEMPLATES[relationship] || GENERIC_POEM_TEMPLATE(recipientName)
    return { poem, provider: 'template' }
  }
}
