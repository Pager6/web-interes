import { useEffect, useRef, useState } from 'react'
import type { JokeItem } from '../models/joke'
import { fetchJoke } from '../services/jokeService'

export function useJokeViewModel() {
  const [joke, setJoke] = useState<JokeItem | null>(null)
  const [typedText, setTypedText] = useState('')
  const [loading, setLoading] = useState(true)
  const [rolling, setRolling] = useState(false)
  const [diceValue, setDiceValue] = useState<number | null>(null)
  const [error, setError] = useState<string | null>(null)
  const typingInterval = useRef<number | null>(null)

  const animateJoke = (text: string) => {
    if (typingInterval.current) {
      window.clearInterval(typingInterval.current)
    }

    setTypedText('')
    setLoading(false)

    let index = 0
    typingInterval.current = window.setInterval(() => {
      setTypedText((previous) => previous + text[index])
      index += 1
      if (index >= text.length) {
        if (typingInterval.current) {
          window.clearInterval(typingInterval.current)
          typingInterval.current = null
        }
      }
    }, 28)
  }

  const loadJoke = () => {
    setLoading(true)
    setError(null)
    setTypedText('')

    fetchJoke()
      .then((nextJoke) => {
        setJoke(nextJoke)
        animateJoke(nextJoke.text)
      })
      .catch((reason) => {
        console.error('Joke fetch failed', reason)
        setError('Не удалось получить шутку. Попробуйте ещё раз через пару секунд.')
      })
      .finally(() => {
        setLoading(false)
      })
  }

  const rollDice = () => {
    setRolling(true)
    setError(null)
    setTypedText('')
    setDiceValue(1 + Math.floor(Math.random() * 6))

    window.setTimeout(() => {
      setRolling(false)
      loadJoke()
    }, 900)
  }

  useEffect(() => {
    loadJoke()

    return () => {
      if (typingInterval.current) {
        window.clearInterval(typingInterval.current)
      }
    }
  }, [])

  return {
    joke,
    typedText,
    loading,
    rolling,
    diceValue,
    error,
    loadJoke,
    rollDice
  }
}
