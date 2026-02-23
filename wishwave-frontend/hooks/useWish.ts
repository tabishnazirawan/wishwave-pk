// ============================================================
// WishWave.pk — useWish Hook
// ============================================================

'use client'

import { useState, useCallback } from 'react'
import type {
  WishPhoto,
  WishMessage,
  CreateWishRequest,
  CreateWishResponse,
  WishPublicResponse
} from '../lib/types'
import { fetchWishPhotos, fetchWishMessages } from '../lib/supabase'

const API_URL = process.env.NEXT_PUBLIC_API_URL

if (!API_URL) {
  throw new Error("NEXT_PUBLIC_API_URL is not defined. Please set it in .env.local")
}

interface UseWishReturn {
  wish: WishPublicResponse | null
  photos: WishPhoto[]
  messages: WishMessage[]
  isLoading: boolean
  isVerified: boolean
  error: string | null
  createWish: (data: CreateWishRequest) => Promise<CreateWishResponse | null>
  loadWish: (wishId: string) => Promise<void>
  verifyCode: (wishId: string, code: string) => Promise<boolean>
}

export function useWish(): UseWishReturn {
  const [wish, setWish] = useState<WishPublicResponse | null>(null)
  const [photos, setPhotos] = useState<WishPhoto[]>([])
  const [messages, setMessages] = useState<WishMessage[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [isVerified, setIsVerified] = useState(false)
  const [error, setError] = useState<string | null>(null)

  // ============================================================
  // CREATE WISH
  // ============================================================
  const createWish = useCallback(async (
    data: CreateWishRequest
  ): Promise<CreateWishResponse | null> => {
    setIsLoading(true)
    setError(null)

    try {
      const response = await fetch(`${API_URL}/api/wishes`, { // ✅ /api prefix
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })

      if (!response.ok) {
        const err = await response.json()
        throw new Error(err.detail || 'Wish create karne mein error aya')
      }

      return await response.json()

    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Unknown error'
      setError(msg)
      return null
    } finally {
      setIsLoading(false)
    }
  }, [])

  // ============================================================
  // LOAD WISH
  // ============================================================
  const loadWish = useCallback(async (wishId: string): Promise<void> => {
    setIsLoading(true)
    setError(null)

    try {
      const response = await fetch(`${API_URL}/api/wishes/${wishId}`) // ✅ /api prefix

      if (!response.ok) {
        if (response.status === 404)
          throw new Error('Yeh wish nahi mili ya expire ho gayi')
        throw new Error('Wish load karne mein error')
      }

      const data: WishPublicResponse = await response.json()
      setWish(data)

    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Unknown error'
      setError(msg)
    } finally {
      setIsLoading(false)
    }
  }, [])

  // ============================================================
  // VERIFY SECURITY CODE
  // ============================================================
  const verifyCode = useCallback(async (
    wishId: string,
    code: string
  ): Promise<boolean> => {
    setIsLoading(true)
    setError(null)

    try {
      const response = await fetch(`${API_URL}/api/wishes/${wishId}/verify`, { // ✅ /api prefix
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          wish_id: wishId,
          security_code: code
        }),
      })

      const data = await response.json()

      if (data.is_correct) {
        setIsVerified(true)

        const [photoData, msgData] = await Promise.all([
          fetchWishPhotos(wishId),
          fetchWishMessages(wishId),
        ])

        setPhotos(photoData)
        setMessages(msgData)

        if (wish) {
          setWish({ ...wish, photos: photoData, messages: msgData })
        }

        return true
      }

      setError('Galat security code — dobara try karo')
      return false

    } catch {
      setError('Verification mein error — please retry')
      return false
    } finally {
      setIsLoading(false)
    }
  }, [wish])

  return { wish, photos, messages, isLoading, isVerified, error, createWish, loadWish, verifyCode }
}