import { useEffect, useMemo, useState } from 'react'

const focusQuotes = [
  'Слушай музыку, которая делает тебя быстрее.',
  'Сделай 2 важных шага до конца часа.',
  'Пусть твой экран светится только полезным контентом.',
  'Маленький ритуал утром задаёт день.',
  'Отключи уведомления и стань глубже в работе.'
]

export function useHomeViewModel() {
  const [heartbeat, setHeartbeat] = useState(72)
  const [quoteIndex, setQuoteIndex] = useState(0)

  useEffect(() => {
    const handle = window.setInterval(() => {
      setHeartbeat(() => 68 + Math.round(Math.random() * 10))
      setQuoteIndex((index) => (index + 1) % focusQuotes.length)
    }, 5200)

    return () => window.clearInterval(handle)
  }, [])

  const currentQuote = useMemo(() => focusQuotes[quoteIndex], [quoteIndex])

  return {
    heartbeat,
    currentQuote
  }
}
