// ============================================================
// WishWave.pk — Supabase Client
// Frontend ke liye Supabase connection
// ============================================================

import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

// Client-side Supabase instance (anon key se — RLS apply hoga)
export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// ============================================================
// Database helper functions
// ============================================================

// Wish fetch karo by wish_id
export async function fetchWish(wishId: string) {
  const { data, error } = await supabase
    .from('wishes')
    .select('*')
    .eq('wish_id', wishId)
    .single()

  if (error) throw new Error(error.message)
  return data
}

// Wish ke photos fetch karo
export async function fetchWishPhotos(wishId: string) {
  const { data, error } = await supabase
    .from('wish_photos')
    .select('*')
    .eq('wish_id', wishId)
    .order('display_order', { ascending: true })

  if (error) throw new Error(error.message)
  return data || []
}

// Group messages fetch karo
export async function fetchWishMessages(wishId: string) {
  const { data, error } = await supabase
    .from('wish_messages')
    .select('*')
    .eq('wish_id', wishId)
    .eq('is_approved', true)
    .order('created_at', { ascending: true })

  if (error) throw new Error(error.message)
  return data || []
}

// View count badao
export async function incrementViewCount(wishId: string) {
  // RPC call — database function se atomically update karo
  await supabase.rpc('increment_view_count', { p_wish_id: wishId })
}

// Group message add karo
export async function addGroupMessage(
  wishId: string,
  senderName: string,
  messageText: string
) {
  const { data, error } = await supabase
    .from('wish_messages')
    .insert({
      wish_id: wishId,
      sender_name: senderName,
      message_text: messageText,
    })
    .select()
    .single()

  if (error) throw new Error(error.message)
  return data
}

// Real-time: naye messages subscribe karo
export function subscribeToMessages(
  wishId: string,
  callback: (message: any) => void
) {
  return supabase
    .channel(`messages:${wishId}`)
    .on(
      'postgres_changes',
      {
        event: 'INSERT',
        schema: 'public',
        table: 'wish_messages',
        filter: `wish_id=eq.${wishId}`,
      },
      (payload) => callback(payload.new)
    )
    .subscribe()
}
