import { useEffect, useMemo, useState } from 'react'
import type { CityInfo } from '../models/city'
import { cityList, getCityLocalTime } from '../services/timeService'

export function useTravelViewModel() {
  const [city, setCity] = useState<CityInfo>(cityList[0])
  const [localTime, setLocalTime] = useState(getCityLocalTime(city.timezone))

  useEffect(() => {
    const handle = window.setInterval(() => {
      setLocalTime(getCityLocalTime(city.timezone))
    }, 1000)
    return () => window.clearInterval(handle)
  }, [city])

  const options = useMemo(() => cityList, [])

  return {
    city,
    localTime,
    options,
    setCity
  }
}
