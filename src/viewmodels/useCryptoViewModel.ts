import { useEffect, useState } from 'react'
import type { CryptoQuote } from '../models/crypto'
import { fetchCryptoQuotes } from '../services/cryptoService'

export function useCryptoViewModel() {
  const [quotes, setQuotes] = useState<CryptoQuote[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const loadQuotes = () => {
    setLoading(true)
    setError(null)

    fetchCryptoQuotes()
      .then(setQuotes)
      .catch((reason) => {
        console.error('Crypto fetch failed', reason)
        setError('Не удалось получить курс криптовалют. Попробуйте позже.')
      })
      .finally(() => setLoading(false))
  }

  useEffect(() => {
    loadQuotes()
  }, [])

  return {
    quotes,
    loading,
    error,
    loadQuotes
  }
}
