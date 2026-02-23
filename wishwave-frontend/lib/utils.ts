// ============================================================
// WishWave.pk — Utility Functions
// ============================================================

// ============================================================
// Security Code Generate karo (6-char alphanumeric)
// Confusing chars remove: 0, O, I, 1
// ============================================================
export function generateSecurityCode(): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789' // ambiguous chars removed
  let code = ''
  for (let i = 0; i < 6; i++) {
    code += chars[Math.floor(Math.random() * chars.length)]
  }
  return code
}

// ============================================================
// Short Wish ID generate karo (8 chars, URL-safe)
// ============================================================
export function generateWishId(): string {
  const chars = 'abcdefghijklmnopqrstuvwxyz0123456789'
  let id = ''
  for (let i = 0; i < 8; i++) {
    id += chars[Math.floor(Math.random() * chars.length)]
  }
  return id
}

// ============================================================
// Wish URL banao
// ============================================================
export function getWishUrl(wishId: string): string {
  const base = process.env.NEXT_PUBLIC_APP_URL || 'https://wishwave.pk'
  return `${base}/wish/${wishId}`
}

// ============================================================
// Check karo wish lock hai ya nahi (midnight lock)
// ============================================================
export function isWishLocked(unlockTime: string | null): boolean {
  if (!unlockTime) return false
  return new Date() < new Date(unlockTime)
}

// ============================================================
// Time until unlock (countdown ke liye)
// ============================================================
export function getTimeUntilUnlock(unlockTime: string): {
  hours: number
  minutes: number
  seconds: number
  total: number
} {
  const now = new Date().getTime()
  const unlock = new Date(unlockTime).getTime()
  const total = Math.max(0, unlock - now)

  return {
    hours: Math.floor(total / (1000 * 60 * 60)),
    minutes: Math.floor((total % (1000 * 60 * 60)) / (1000 * 60)),
    seconds: Math.floor((total % (1000 * 60)) / 1000),
    total,
  }
}

// ============================================================
// Aaj raat 12:00 AM ka timestamp banao (midnight surprise ke liye)
// ============================================================
export function getTonightMidnight(): Date {
  const midnight = new Date()
  midnight.setHours(24, 0, 0, 0) // agle din ki midnight
  return midnight
}

// ============================================================
// Number pad karo (countdown display ke liye)
// e.g. 5 → "05"
// ============================================================
export function padZero(n: number): string {
  return n.toString().padStart(2, '0')
}

// ============================================================
// Date format karo (human readable)
// ============================================================
export function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString('en-PK', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}

// ============================================================
// Class names combine karo (cn utility)
// ============================================================
export function cn(...classes: (string | undefined | null | false)[]): string {
  return classes.filter(Boolean).join(' ')
}

// ============================================================
// Clipboard mein copy karo
// ============================================================
export async function copyToClipboard(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    // Fallback for older browsers
    const el = document.createElement('textarea')
    el.value = text
    document.body.appendChild(el)
    el.select()
    document.execCommand('copy')
    document.body.removeChild(el)
    return true
  }
}

// ============================================================
// WhatsApp share URL banao
// ============================================================
export function getWhatsAppShareUrl(message: string): string {
  return `https://wa.me/?text=${encodeURIComponent(message)}`
}

// ============================================================
// Image compress karo (browser-side, paid feature ke liye)
// ============================================================
export async function compressImage(
  file: File,
  maxSizeKB: number = 500
): Promise<Blob> {
  return new Promise((resolve) => {
    const reader = new FileReader()
    reader.onload = (e) => {
      const img = new Image()
      img.onload = () => {
        const canvas = document.createElement('canvas')
        let { width, height } = img

        // Max 1200px wide
        if (width > 1200) {
          height = (height * 1200) / width
          width = 1200
        }

        canvas.width = width
        canvas.height = height
        const ctx = canvas.getContext('2d')!
        ctx.drawImage(img, 0, 0, width, height)

        // Quality kam karo jab tak size limit ke andar na ho
        let quality = 0.9
        const tryCompress = () => {
          canvas.toBlob(
            (blob) => {
              if (!blob) return resolve(new Blob())
              if (blob.size / 1024 <= maxSizeKB || quality <= 0.1) {
                resolve(blob)
              } else {
                quality -= 0.1
                tryCompress()
              }
            },
            'image/jpeg',
            quality
          )
        }
        tryCompress()
      }
      img.src = e.target?.result as string
    }
    reader.readAsDataURL(file)
  })
}

// ============================================================
// Truncate text (long text short karo)
// ============================================================
export function truncate(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text
  return text.slice(0, maxLength) + '...'
}

// ============================================================
// Relationship label Urdu mein (display ke liye)
// ============================================================
export const RELATIONSHIP_URDU: Record<string, string> = {
  girlfriend: 'Girlfriend',
  boyfriend: 'Boyfriend',
  mother: 'Ammi / Mama',
  father: 'Abu / Baba',
  sister: 'Baji / Behn',
  brother: 'Bhai',
  husband: 'Shauhar',
  wife: 'Biwi',
  'best-friend': 'Yaar / Dost',
}
