import { useEffect, useState } from 'react'
import { getWeatherIconUrl, getYandexWeather } from '../services/weatherService'
import type { WeatherData } from '../models/weather'

export function useWeatherViewModel() {
  const [weather, setWeather] = useState<WeatherData | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    setLoading(true)
    setError(null)

    getYandexWeather()
      .then((data) => setWeather(data))
      .catch((error) => {
        console.error('Weather fetch failed', error)
        setError('Не удалось загрузить данные погоды. Проверьте подключение и попробуйте снова.')
      })
      .finally(() => setLoading(false))
  }, [])

  return {
    weather,
    loading,
    error,
    getWeatherIconUrl
  }
}
