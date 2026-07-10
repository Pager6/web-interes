import { useMemo, useState } from 'react'

const scenes = [
  {
    id: 'dawn',
    title: 'Рассветный лес',
    description: 'Мягкий ветерок, пение птиц и свежесть утра.',
    color: '#8fd7ff'
  },
  {
    id: 'coastal',
    title: 'Морской прибой',
    description: 'Волны врезаются в берег, и воздух наполняется солью.',
    color: '#9be9cd'
  },
  {
    id: 'studio',
    title: 'Тихая студия',
    description: 'Бумага, свеча и лёгкий шум страницы.',
    color: '#ffde8a'
  },
  {
    id: 'zen',
    title: 'Зен-сад',
    description: 'Тишина, камни и звук падающей воды.',
    color: '#d7b6ff'
  }
]

export function useSoundSpaViewModel() {
  const [scene, setScene] = useState(scenes[0])
  const [volume, setVolume] = useState(60)
  const [playback, setPlayback] = useState(false)

  const status = useMemo(() => {
    if (!playback) {
      return 'Остановлено'
    }
    return `Играет: ${scene.title}`
  }, [playback, scene])

  return {
    scenes,
    scene,
    setScene,
    volume,
    setVolume,
    playback,
    setPlayback,
    status
  }
}
