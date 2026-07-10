import { useEffect, useMemo, useState } from 'react'

const presets = [
  { label: 'Quick Break', minutes: 10 },
  { label: 'Deep Flow', minutes: 20 },
  { label: 'Long Sprint', minutes: 30 }
]

export function useFocusBoosterViewModel() {
  const [duration, setDuration] = useState(presets[1].minutes)
  const [remaining, setRemaining] = useState(duration * 60)
  const [running, setRunning] = useState(false)

  useEffect(() => {
    setRemaining(duration * 60)
  }, [duration])

  useEffect(() => {
    if (!running) {
      return
    }

    const timer = window.setInterval(() => {
      setRemaining((value) => {
        if (value <= 1) {
          window.clearInterval(timer)
          setRunning(false)
          return 0
        }
        return value - 1
      })
    }, 1000)

    return () => window.clearInterval(timer)
  }, [running])

  const percent = useMemo(() => {
    return Math.max(0, Math.round(((duration * 60 - remaining) / (duration * 60)) * 100))
  }, [duration, remaining])

  const minutes = Math.floor(remaining / 60)
  const seconds = remaining % 60

  return {
    presets,
    duration,
    setDuration,
    remaining,
    running,
    setRunning,
    percent,
    minutes,
    seconds,
    isFinished: remaining === 0
  }
}
