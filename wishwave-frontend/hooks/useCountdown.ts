// ============================================================
// WishWave.pk — useCountdown Hook
// Midnight lock ke liye countdown timer
// ============================================================

'use client'

import { useState, useEffect, useCallback } from 'react'
import { getTimeUntilUnlock, padZero } from '../lib/utils'

interface CountdownState {
  hours: string
  minutes: string
  seconds: string
  isExpired: boolean    // Countdown khatam ho gaya = wish unlock
  total: number
}

export function useCountdown(unlockTime: string | null): CountdownState {
  const calculate = useCallback((): CountdownState => {
    if (!unlockTime) {
      return { hours: '00', minutes: '00', seconds: '00', isExpired: true, total: 0 }
    }

    const { hours, minutes, seconds, total } = getTimeUntilUnlock(unlockTime)

    return {
      hours: padZero(hours),
      minutes: padZero(minutes),
      seconds: padZero(seconds),
      isExpired: total <= 0,
      total,
    }
  }, [unlockTime])

  const [state, setState] = useState<CountdownState>(calculate)

  useEffect(() => {
    if (!unlockTime) return

    // Pehle check karo
    const initial = calculate()
    setState(initial)

    // Agar already expired hai toh timer mat chalao
    if (initial.isExpired) return

    // Har second update karo
    const interval = setInterval(() => {
      const updated = calculate()
      setState(updated)

      // Jab expire ho toh interval clear karo
      if (updated.isExpired) {
        clearInterval(interval)
      }
    }, 1000)

    return () => clearInterval(interval)
  }, [unlockTime, calculate])

  return state
}
