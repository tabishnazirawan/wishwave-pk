// ============================================================
// WishWave.pk — useGroupWish Hook
// Real-time group messages (Supabase Realtime)
// ============================================================

'use client'

import { useState, useEffect, useCallback } from 'react'
import type { WishMessage } from '../lib/types'
import { addGroupMessage, subscribeToMessages } from '../lib/supabase'

interface UseGroupWishReturn {
  messages: WishMessage[]
  isLoading: boolean
  isSending: boolean
  error: string | null
  sendMessage: (senderName: string, messageText: string) => Promise<boolean>
  setInitialMessages: (msgs: WishMessage[]) => void
}

export function useGroupWish(wishId: string): UseGroupWishReturn {
  const [messages, setMessages] = useState<WishMessage[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [isSending, setIsSending] = useState(false)
  const [error, setError] = useState<string | null>(null)

  // Initial messages set karo (useWish se load hone ke baad)
  const setInitialMessages = useCallback((msgs: WishMessage[]) => {
    setMessages(msgs)
  }, [])

  // Real-time subscription — naye messages auto-add ho jayein
  useEffect(() => {
    if (!wishId) return

    const channel = subscribeToMessages(wishId, (newMessage: WishMessage) => {
      setMessages(prev => {
        // Duplicate check
        if (prev.some(m => m.id === newMessage.id)) return prev
        return [...prev, newMessage]
      })
    })

    // Cleanup on unmount
    return () => {
      channel.unsubscribe()
    }
  }, [wishId])

  // Message send karo
  const sendMessage = useCallback(async (
    senderName: string,
    messageText: string
  ): Promise<boolean> => {
    // Validation
    if (!senderName.trim() || !messageText.trim()) {
      setError('Naam aur message dono required hain')
      return false
    }
    if (messageText.length > 300) {
      setError('Message 300 characters se zyada nahi ho sakta')
      return false
    }

    setIsSending(true)
    setError(null)

    try {
      const newMsg = await addGroupMessage(wishId, senderName.trim(), messageText.trim())
      // Real-time subscription auto-add karega, but fallback ke liye:
      setMessages(prev => {
        if (prev.some(m => m.id === newMsg.id)) return prev
        return [...prev, newMsg]
      })
      return true

    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Message send nahi hua'
      setError(msg)
      return false
    } finally {
      setIsSending(false)
    }
  }, [wishId])

  return { messages, isLoading, isSending, error, sendMessage, setInitialMessages }
}
