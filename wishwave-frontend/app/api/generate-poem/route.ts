// ============================================================
// WishWave.pk — Next.js API Route: /api/generate-poem
// Frontend se directly Claude API call (alternative to backend)
// ============================================================

import { NextRequest, NextResponse } from 'next/server'
import Anthropic from '@anthropic-ai/sdk'
import type { RelationshipType, PoemTone, GeneratePoemResponse } from '../../../lib/types'
import { POEM_TEMPLATES, GENERIC_POEM_TEMPLATE } from '../../../lib/constants'

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
})

// Claude ke liye prompt banao
function buildClaudePrompt(
  relationship: RelationshipType,
  recipientName: string,
  personalDetails: string,
  tone: PoemTone
): string {
  const toneDescriptions: Record<PoemTone, string> = {
    romantic:    'deeply romantic, loving, and intimate',
    emotional:   'deeply emotional, heartfelt, and touching — may bring tears',
    funny:       'warm, playful, and lighthearted with some humor',
    respectful:  'respectful, warm, and full of genuine admiration',
  }

  return `You are a heartfelt birthday poem writer specializing in South Asian relationships and emotions.

Write a beautiful, personal birthday poem with these details:

Relationship: ${relationship} (this is for someone's ${relationship})
Recipient Name: ${recipientName}
Personal Details: ${personalDetails || 'No specific details provided'}
Tone: ${toneDescriptions[tone]}

Requirements:
- EXACTLY 4 stanzas, 4 lines each (total 16 lines)
- English language only
- Mention their name "${recipientName}" at least once, naturally
- Match the tone perfectly for a ${relationship} relationship
- Make it feel deeply personal and sincere
- Do NOT use cliches like "may your day be filled with joy" or "wishing you all the best"
- Do NOT add any title, introduction, or explanation
- Do NOT add quotation marks or asterisks
- Output ONLY the poem text, nothing else

Write the poem now:`
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const { relationship, recipient_name, personal_details, tone } = body

    // Validation
    if (!relationship || !recipient_name || !tone) {
      return NextResponse.json(
        { error: 'relationship, recipient_name, and tone required' },
        { status: 400 }
      )
    }

    // ===== Claude API try karo =====
    try {
      const message = await anthropic.messages.create({
        model: 'claude-opus-4-5',
        max_tokens: 600,
        messages: [
          {
            role: 'user',
            content: buildClaudePrompt(relationship, recipient_name, personal_details || '', tone),
          }
        ],
      })

      const poem = (message.content[0] as any).text?.trim()

      if (poem) {
        const response: GeneratePoemResponse = { poem, provider: 'claude' }
        return NextResponse.json(response)
      }

      throw new Error('Empty response from Claude')

    } catch (claudeError) {
      console.error('Claude API error:', claudeError)

      // ===== Template fallback =====
      const poem = POEM_TEMPLATES[relationship] || GENERIC_POEM_TEMPLATE(recipient_name)
      const response: GeneratePoemResponse = { poem, provider: 'template' }
      return NextResponse.json(response)
    }

  } catch (error) {
    console.error('Generate poem route error:', error)
    return NextResponse.json(
      { error: 'Poem generation failed' },
      { status: 500 }
    )
  }
}
