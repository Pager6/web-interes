export interface WeatherFact {
  temp: number
  feels_like: number
  condition: string
  wind_speed: number
  humidity: number
  icon: string
}

export interface WeatherForecastDay {
  date: string
  temp_day: number
  temp_night: number
  condition: string
  icon: string
}

export interface WeatherData {
  placeName: string
  fact: WeatherFact
  forecasts: WeatherForecastDay[]
  lastUpdated: string
}
