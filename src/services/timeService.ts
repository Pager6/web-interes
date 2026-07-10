import type { CityInfo } from '../models/city'

export const cityList: CityInfo[] = [
  { id: 'moscow', label: 'Москва', timezone: 'Europe/Moscow', country: 'Россия', emoji: '🇷🇺' },
  { id: 'london', label: 'Лондон', timezone: 'Europe/London', country: 'Великобритания', emoji: '🇬🇧' },
  { id: 'newyork', label: 'Нью-Йорк', timezone: 'America/New_York', country: 'США', emoji: '🇺🇸' },
  { id: 'tokyo', label: 'Токио', timezone: 'Asia/Tokyo', country: 'Япония', emoji: '🇯🇵' },
  { id: 'sydney', label: 'Сидней', timezone: 'Australia/Sydney', country: 'Австралия', emoji: '🇦🇺' }
]

export function getCityLocalTime(timezone: string) {
  return new Date().toLocaleString('ru-RU', {
    timeZone: timezone,
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    day: '2-digit',
    month: '2-digit'
  })
}
