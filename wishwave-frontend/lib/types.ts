// ============================================================
// WishWave.pk — TypeScript Types
// Yahan sab types define hain — import karke use karo
// ============================================================

// Relationship types jo app support karta hai
export type RelationshipType =
  | 'girlfriend'
  | 'boyfriend'
  | 'mother'
  | 'father'
  | 'sister'
  | 'brother'
  | 'husband'
  | 'wife'
  | 'best-friend'

// Music tracks
export type MusicTrack =
  | 'soft-birthday'
  | 'emotional-piano'
  | 'party-vibes'
  | 'romantic-instrumental'

// Poem tone
export type PoemTone = 'romantic' | 'emotional' | 'funny' | 'respectful'

// Payment methods Pakistan mein
export type PaymentMethod = 'jazzcash' | 'easypaisa'

// Payment status
export type PaymentStatus = 'pending' | 'success' | 'failed'

// AI provider jo poem generate kare
export type AIProvider = 'claude' | 'gemini' | 'template'

// ============================================================
// Main Wish Type
// ============================================================
export interface Wish {
  id: string                        // UUID
  wish_id: string                   // Short ID e.g. "abc123" for URL
  creator_name: string | null
  recipient_name: string
  relationship_type: RelationshipType
  security_code: string             // 6-char code
  unlock_time: string | null        // ISO timestamp — midnight lock
  is_paid: boolean
  payment_method: PaymentMethod | null
  payment_status: PaymentStatus
  ai_poem: string | null
  ai_provider: AIProvider | null
  music_track: MusicTrack
  theme: string
  poem_tone: PoemTone
  personal_details: string | null
  view_count: number
  created_at: string
  expires_at: string
}

// ============================================================
// Wish Photo
// ============================================================
export interface WishPhoto {
  id: string
  wish_id: string
  photo_url: string                 // Cloudinary URL ya stock photo path
  quote_text: string
  display_order: number
  is_custom: boolean                // User uploaded = true, stock = false
  created_at: string
}

// ============================================================
// Group Message (friends ka message)
// ============================================================
export interface WishMessage {
  id: string
  wish_id: string
  sender_name: string
  message_text: string
  is_approved: boolean
  created_at: string
}

// ============================================================
// Payment Record
// ============================================================
export interface Payment {
  id: string
  wish_id: string
  amount: number                    // PKR mein (e.g. 100)
  method: PaymentMethod
  transaction_id: string | null
  status: PaymentStatus
  created_at: string
}

// ============================================================
// API Request/Response Types
// ============================================================

// Wish banane ka request
export interface CreateWishRequest {
  recipient_name: string
  creator_name?: string
  relationship_type: RelationshipType
  security_code: string
  poem_tone: PoemTone
  personal_details?: string
  music_track: MusicTrack
  midnight_surprise: boolean        // true = unlock_time set hoga
  photos: CreatePhotoRequest[]
}

export interface CreatePhotoRequest {
  photo_url: string
  quote_text: string
  display_order: number
  is_custom: boolean
}

// Wish banane ka response
export interface CreateWishResponse {
  success: boolean
  wish_id: string
  share_url: string
  security_code: string
  poem: string
  ai_provider: AIProvider
}

// Security verify karne ka request
export interface VerifySecurityRequest {
  wish_id: string
  security_code: string
}

export interface VerifySecurityResponse {
  success: boolean
  is_correct: boolean
  message?: string
}

// Wish fetch response (public — poem etc. security ke baad milta hai)
export interface WishPublicResponse {
  wish_id: string
  recipient_name: string
  relationship_type: RelationshipType
  music_track: MusicTrack
  is_locked: boolean                // Midnight lock active hai?
  unlock_time: string | null
  created_at: string
  // Security ke baad yeh milta hai:
  photos?: WishPhoto[]
  ai_poem?: string
  messages?: WishMessage[]
  is_paid?: boolean
}

// Group message add karne ka request
export interface AddMessageRequest {
  wish_id: string
  sender_name: string
  message_text: string
}

// AI poem generation request (backend se)
export interface GeneratePoemRequest {
  relationship: RelationshipType
  recipient_name: string
  personal_details?: string
  tone: PoemTone
}

export interface GeneratePoemResponse {
  poem: string
  provider: AIProvider
}

// ============================================================
// Form State Types (frontend form ke liye)
// ============================================================
export interface WishFormState {
  step: number                      // 1-5
  relationship: RelationshipType | null
  recipient_name: string
  creator_name: string
  personal_details: string
  poem_tone: PoemTone
  selected_photos: number[]         // indexes
  music_track: MusicTrack
  security_code: string
  midnight_surprise: boolean
}

// ============================================================
// UI Component Props
// ============================================================
export interface ButtonProps {
  children: React.ReactNode
  onClick?: () => void
  disabled?: boolean
  loading?: boolean
  variant?: 'primary' | 'secondary' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
  className?: string
  type?: 'button' | 'submit'
}

export interface InputProps {
  label?: string
  placeholder?: string
  value: string
  onChange: (val: string) => void
  error?: string
  required?: boolean
  maxLength?: number
  className?: string
}

export interface ModalProps {
  isOpen: boolean
  onClose: () => void
  title?: string
  children: React.ReactNode
}

// ============================================================
// Constants Types
// ============================================================
export interface RelationshipInfo {
  type: RelationshipType
  label: string
  emoji: string
  quotes: string[]
  stockPhotos: string[]            // public/stock-photos/ se paths
}

export interface MusicTrackInfo {
  id: MusicTrack
  name: string
  mood: string
  emoji: string
  file: string                     // public/music/ se path
}
