// ============================================================
// WishWave.pk — MusicPlayer Component
// Background music — user interaction ke baad auto-play
// ============================================================

'use client'

import { useState, useEffect, useRef } from 'react'
import type { MusicTrack } from '../../lib/types'
import { MUSIC_TRACKS } from '../../lib/constants'

interface Props {
  track: MusicTrack
}

export default function MusicPlayer({ track }: Props) {
  const [isPlaying, setIsPlaying] = useState(false)
  const [volume, setVolume] = useState(0.5)
  const [isVisible, setIsVisible] = useState(true)
  const audioRef = useRef<HTMLAudioElement | null>(null)

  const trackInfo = MUSIC_TRACKS.find(t => t.id === track)

  useEffect(() => {
    // Audio element create karo
    const audio = new Audio(trackInfo?.file || '/music/soft-birthday.mp3')
    audio.loop = true
    audio.volume = volume
    audioRef.current = audio

    // User interaction pe auto-play try karo
    const tryPlay = () => {
      audio.play()
        .then(() => setIsPlaying(true))
        .catch(() => {
          // Browser ne block kiya — user manually play karega
          setIsPlaying(false)
        })
    }

    // Click pe play
    document.addEventListener('click', tryPlay, { once: true })

    return () => {
      audio.pause()
      audio.src = ''
      document.removeEventListener('click', tryPlay)
    }
  }, [track, trackInfo])

  const togglePlay = () => {
    const audio = audioRef.current
    if (!audio) return

    if (isPlaying) {
      audio.pause()
      setIsPlaying(false)
    } else {
      audio.play().then(() => setIsPlaying(true)).catch(console.error)
    }
  }

  const handleVolume = (e: React.ChangeEvent<HTMLInputElement>) => {
    const vol = parseFloat(e.target.value)
    setVolume(vol)
    if (audioRef.current) audioRef.current.volume = vol
  }

  if (!isVisible) return null

  return (
    <div className={`music-player ${isPlaying ? 'playing' : 'paused'}`}>
      {/* Track info */}
      <div className="player-info">
        <div className="player-icon">{trackInfo?.emoji || '🎵'}</div>
        <div className="player-track">
          <div className="player-name">{trackInfo?.name}</div>
          {isPlaying && (
            <div className="player-bars" aria-label="Playing">
              <span /><span /><span /><span />
            </div>
          )}
        </div>
      </div>

      {/* Controls */}
      <div className="player-controls">
        <button
          className="player-play-btn"
          onClick={togglePlay}
          aria-label={isPlaying ? 'Pause' : 'Play'}
          type="button"
        >
          {isPlaying ? '⏸' : '▶'}
        </button>

        <input
          type="range"
          min="0"
          max="1"
          step="0.05"
          value={volume}
          onChange={handleVolume}
          className="volume-slider"
          aria-label="Volume"
        />

        <button
          className="player-close-btn"
          onClick={() => {
            audioRef.current?.pause()
            setIsVisible(false)
          }}
          aria-label="Close player"
          type="button"
        >
          ✕
        </button>
      </div>
    </div>
  )
}
