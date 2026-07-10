import axios from 'axios'
import type { WeatherData, WeatherForecastDay } from '../models/weather'

const API_KEY = 'dd307802-88ee-4af4-bf24-e688b915ab89'
const BASE_URL = 'https://api.weather.yandex.ru/v2/forecast'

function formatForecastDay(forecast: any): WeatherForecastDay {
  const icon = forecast.parts?.day?.icon ?? forecast.icon ?? 'ovc'

  return {
    date: forecast.date,
    temp_day: forecast.parts?.day?.temp_avg ?? forecast.temp_day ?? 0,
    temp_night: forecast.parts?.night?.temp_avg ?? forecast.temp_night ?? 0,
    condition: forecast.parts?.day?.condition ?? forecast.condition ?? 'unknown',
    icon: icon
  }
}

export async function getYandexWeather(): Promise<WeatherData> {
  const response = await axios.get(BASE_URL, {
    headers: {
      'X-Yandex-API-Key': API_KEY
    },
    params: {
      lat: 56.7787468,
      lon: 54.1500704,
      lang: 'ru_RU',
      limit: 5
    }
  })

  const payload = response.data
  const fact = payload.fact
  const forecastDays = Array.isArray(payload.forecasts)
    ? payload.forecasts.slice(0, 5).map(formatForecastDay)
    : []

  return {
    placeName: payload.geo_object?.locality?.name ?? payload.geo_object?.province?.name ?? 'Ваш город',
    fact: {
      temp: fact.temp,
      feels_like: fact.feels_like,
      condition: fact.condition,
      wind_speed: fact.wind_speed,
      humidity: fact.humidity,
      icon: fact.icon
    },
    forecasts: forecastDays,
    lastUpdated: new Date(fact.obs_time * 1000).toLocaleString('ru-RU', {
      hour: '2-digit',
      minute: '2-digit',
      day: '2-digit',
      month: '2-digit'
    })
  }
}

export function getWeatherIconUrl(iconCode: string) {
  return `https://yastatic.net/weather/i/icons/funky/dark/${iconCode}.svg`
}
