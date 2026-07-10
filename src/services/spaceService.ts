import axios from 'axios'
import type { SpaceMedia } from '../models/space'

const NASA_URL = 'https://api.nasa.gov/planetary/apod'
const NASA_API_KEY = 'DEMO_KEY'

export async function fetchSpaceMedia(): Promise<SpaceMedia> {
  const response = await axios.get(NASA_URL, {
    params: {
      api_key: NASA_API_KEY
    }
  })

  const payload = response.data

  return {
    title: payload.title,
    explanation: payload.explanation,
    date: payload.date,
    url: payload.url,
    media_type: payload.media_type,
    credit: payload.copyright ?? 'NASA'
  }
}
