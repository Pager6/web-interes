import { useEffect, useMemo, useState } from 'react'

const tracks = [
  {
    id: 'aurora',
    title: 'Aurora Chill',
    artist: 'Pogoda Studio',
    duration: 246,
    mood: 'Нежная инди-эмпатия в ночном городе',
    accent: '#90b4ff'
  },
  {
    id: 'nebula',
    title: 'Nebula Drive',
    artist: 'Cloud Waves',
    duration: 218,
    mood: 'Глубокий бит с воздушными синтезаторами',
    accent: '#8de2d4'
  },
  {
    id: 'moment',
    title: 'Studio Moment',
    artist: 'Pogoda Lab',
    duration: 192,
    mood: 'Минималистичный ритм для сосредоточенности',
    accent: '#f5b7ff'
  }
]

function formatTime(seconds: number) {
  const minutes = Math.floor(seconds / 60)
  const remaining = seconds % 60
  return `${minutes}:${remaining.toString().padStart(2, '0')}`
}

export function useMusicHubViewModel() {
  const [currentTrack, setCurrentTrack] = useState(tracks[0])
  const [playback, setPlayback] = useState(false)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    setProgress(0)
    setPlayback(false)
  }, [currentTrack])

  useEffect(() => {
    if (!playback) {
      return
    }

    const interval = window.setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          setPlayback(false)
          return 100
        }
        return prev + 1
      })
    }, 240)

    return () => {
      window.clearInterval(interval)
    }
  }, [playback, currentTrack])

  const elapsedSeconds = useMemo(
    () => Math.round((currentTrack.duration * progress) / 100),
    [currentTrack.duration, progress]
  )

  const timeLabel = `${formatTime(elapsedSeconds)} / ${formatTime(currentTrack.duration)}`

  const trackSummary = `${currentTrack.artist} • ${currentTrack.mood}`

  const togglePlayback = () => setPlayback((value) => !value)

  return {
    tracks,
    currentTrack,
    setCurrentTrack,
    playback,
    togglePlayback,
    progress,
    timeLabel,
    trackSummary
  }
}
