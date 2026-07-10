import { useEffect, useState } from 'react'
import type { SpaceMedia } from '../models/space'
import { fetchSpaceMedia } from '../services/spaceService'

export function useSpaceViewModel() {
  const [media, setMedia] = useState<SpaceMedia | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)

  const loadMedia = () => {
    setLoading(true)
    setError(null)

    fetchSpaceMedia()
      .then(setMedia)
      .catch((reason) => {
        console.error('Space media fetch failed', reason)
        setError('Не удалось загрузить космический материал. Попробуйте снова.')
      })
      .finally(() => setLoading(false))
  }

  useEffect(() => {
    loadMedia()
  }, [])

  return {
    media,
    error,
    loading,
    loadMedia
  }
}
