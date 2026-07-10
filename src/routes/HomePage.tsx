import { ChevronRight, Clock3, CloudRain, Globe2, Music2, Rocket, Sparkles, TrendingUp } from 'lucide-react'
import Button from '@mui/material/Button'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import Grid from '@mui/material/Grid'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import Box from '@mui/material/Box'
import { Link } from 'react-router-dom'
import { FeatureCard } from '../components/FeatureCard'
import { AnimatedSection } from '../components/AnimatedSection'
import { useHomeViewModel } from '../viewmodels/useHomeViewModel'

const features = [
  {
    title: 'Time Bazaar',
    description: 'Оплати поэтапно или посмотри рекламу, чтобы узнать точное время.',
    accent: 'linear-gradient(135deg, #84d4ff, #2772ff)',
    icon: <Clock3 size={22} strokeWidth={1.7} />,
    href: '/time-bazaar'
  },
  {
    title: 'Weather Oracle',
    description: 'Свежая погода твоего города от Яндекс с полной картиной дня.',
    accent: 'linear-gradient(135deg, #a8fdff, #47b8ff)',
    icon: <CloudRain size={22} strokeWidth={1.7} />,
    href: '/weather-oracle'
  },
  {
    title: 'Joke Arcade',
    description: 'Лучшие русские шутки с развлечением и эффектом набора текста.',
    accent: 'linear-gradient(135deg, #ffd37c, #ff7da3)',
    icon: <Sparkles size={22} strokeWidth={1.7} />,
    href: '/joke-arcade'
  },
  {
    title: 'Space Vault',
    description: 'Космическая лента NASA APOD и визуальный залп вдохновения.',
    accent: 'linear-gradient(135deg, #a687ff, #3f5cff)',
    icon: <Rocket size={22} strokeWidth={1.7} />,
    href: '/space-vault'
  },
  {
    title: 'Music Hub',
    description: 'Интерактивный музыкальный зал с плейлистом и премиальной атмосферой.',
    accent: 'linear-gradient(135deg, #7bb7ff, #6ea4ff)',
    icon: <Music2 size={22} strokeWidth={1.7} />,
    href: '/music-hub'
  },
  {
    title: 'Sound Spa',
    description: 'Построй звуковую атмосферу для работы или отдыха.',
    accent: 'linear-gradient(135deg, #9ee3ff, #8ed5ca)',
    icon: <Music2 size={22} strokeWidth={1.7} />,
    href: '/sound-spa'
  },
  {
    title: 'Crypto Lab',
    description: 'Живая сводка рублёвого и долларового курса биткоина, эфира и BNB.',
    accent: 'linear-gradient(135deg, #66ffb0, #0d7d5b)',
    icon: <TrendingUp size={22} strokeWidth={1.7} />,
    href: '/crypto-lab'
  },
  {
    title: 'Travel Portal',
    description: 'Мировые часы и быстрый взгляд на городские ритмы.',
    accent: 'linear-gradient(135deg, #9ea7ff, #4fe2d7)',
    icon: <Globe2 size={22} strokeWidth={1.7} />,
    href: '/travel-portal'
  },
  {
    title: 'Rituals Lab',
    description: 'Набор энергичных ритуалов для продуктивного и спокойного дня.',
    accent: 'linear-gradient(135deg, #ff9b8f, #ffa74f)',
    icon: <Sparkles size={22} strokeWidth={1.7} />,
    href: '/rituals'
  },
  {
    title: 'Focus Booster',
    description: 'Запусти таймер и держи ритм без лишнего шума.',
    accent: 'linear-gradient(135deg, #f7a0ff, #9f7bff)',
    icon: <Sparkles size={22} strokeWidth={1.7} />,
    href: '/focus-booster'
  }
]

export function HomePage() {
  const { heartbeat, currentQuote } = useHomeViewModel()

  return (
    <AnimatedSection>
      <Box sx={{ borderRadius: 4, p: { xs: 4, md: 6 }, mb: 4, position: 'relative', overflow: 'hidden', background: 'linear-gradient(180deg, rgba(16, 24, 64, .95), rgba(6,10,28,.95))', boxShadow: '0 40px 100px rgba(0,0,0,0.28)' }}>
        <Stack spacing={4}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, flexWrap: 'wrap' }}>
            <Typography variant="overline" sx={{ color: 'primary.light', letterSpacing: 2.5 }}>
              Экспериментальный портал
            </Typography>
          </Box>
          <Grid container spacing={4} sx={{ alignItems: 'center' }}>
            <Grid size={{ xs: 12, md: 7 }}>
              <Stack spacing={3}>
                <Typography component="h1" variant="h2" sx={{ lineHeight: 1.02 }}>
                  Здесь каждый экран похож на презентацию нового айфона.
                </Typography>
                <Typography variant="h6" color="text.secondary" sx={{ maxWidth: 680 }}>
                  Pogoda Lab объединяет погоду, музыку, шутки и ритмы в премиальном пространстве с плавными переходами и мощными микровзаимодействиями.
                </Typography>
                <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
                  <Button
                    component={Link}
                    to="/weather-oracle"
                    variant="contained"
                    endIcon={<ChevronRight size={18} />}
                    sx={{ width: { xs: '100%', sm: 'auto' } }}
                  >
                    Посмотреть погоду
                  </Button>
                  <Button component={Link} to="/time-bazaar" variant="outlined" sx={{ width: { xs: '100%', sm: 'auto' } }}>
                    Как насчёт времени?
                  </Button>
                </Stack>
              </Stack>
            </Grid>
            <Grid size={{ xs: 12, md: 5 }}>
              <Card sx={{ p: 3, borderRadius: 4, background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.12)' }}>
                <CardContent>
                  <Typography variant="overline" color="primary.light" letterSpacing={2} sx={{ mb: 2 }}>
                    Сегодняшний дежурный фокус
                  </Typography>
                  <Grid container spacing={2}>
                    <Grid size={6}>
                      <Typography variant="subtitle2" color="text.secondary">
                        Пульс дизайна
                      </Typography>
                      <Typography variant="h4" sx={{ mt: 1 }}>{heartbeat} BPM</Typography>
                    </Grid>
                    <Grid size={6}>
                      <Typography variant="subtitle2" color="text.secondary">
                        Совет
                      </Typography>
                      <Typography variant="h6" sx={{ mt: 1 }}>{currentQuote}</Typography>
                    </Grid>
                  </Grid>
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        </Stack>
      </Box>

      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid size={{ xs: 12, md: 6 }}>
          <Card sx={{ p: 4, minHeight: 220, background: 'rgba(255,255,255,0.05)' }}>
            <Typography variant="overline" color="primary.light" sx={{ mb: 2 }}>
              Пульс лаборатории
            </Typography>
            <Typography variant="h3" gutterBottom>{heartbeat} BPM</Typography>
            <Typography color="text.secondary">Сердце интерфейса бьется вместе с тобой.</Typography>
          </Card>
        </Grid>
        <Grid xs={12} md={6}>
          <Card sx={{ p: 4, minHeight: 220, background: 'linear-gradient(135deg, rgba(121, 200, 255, 0.16), rgba(140, 82, 255, 0.15))' }}>
            <Typography variant="overline" color="primary.light" sx={{ mb: 2 }}>
              Совет дня
            </Typography>
            <Typography variant="h4" gutterBottom>{currentQuote}</Typography>
            <Typography color="text.secondary">50% креатива, 50% сосредоточенности и 100% атмосферы.</Typography>
          </Card>
        </Grid>
      </Grid>

      <Grid container spacing={3} sx={{ mb: 4 }}>
        {features.map((feature) => (
          <Grid size={{ xs: 12, sm: 6, md: 4, lg: 3 }} key={feature.title}>
            <FeatureCard {...feature} />
          </Grid>
        ))}
      </Grid>

      <Grid container spacing={3}>
        <Grid xs={12} md={7}>
          <Card sx={{ p: 4, minHeight: 260, background: 'rgba(255,255,255,0.05)' }}>
            <Typography variant="overline" color="primary.light" sx={{ mb: 2 }}>
              Почему здесь всё так круто?
            </Typography>
            <Typography color="text.secondary">
              Pogoda Lab собран как космический сад из нескольких экспериментов. Здесь ты можешь выиграть время, проверить погоду Яндекса, зарядиться шуткой и заглянуть в самые тихие углы вселенной.
            </Typography>
          </Card>
        </Grid>
        <Grid xs={12} md={5}>
          <Stack spacing={3}>
            <Card sx={{ p: 3, background: 'rgba(255,255,255,0.05)' }}>
              <Typography variant="overline" color="primary.light" sx={{ mb: 2 }}>Скорость</Typography>
              <Typography color="text.secondary">Каждый экран открыт за миллисекунды и легко читается на телефоне и десктопе.</Typography>
            </Card>
            <Card sx={{ p: 3, background: 'rgba(255,255,255,0.05)' }}>
              <Typography variant="overline" color="primary.light" sx={{ mb: 2 }}>Интеграции</Typography>
              <Typography color="text.secondary">Погода от Яндекс, шутки от JokeAPI, космос от NASA и курс крипто из Coingecko.</Typography>
            </Card>
            <Card sx={{ p: 3, background: 'rgba(255,255,255,0.05)' }}>
              <Typography variant="overline" color="primary.light" sx={{ mb: 2 }}>Дизайн</Typography>
              <Typography color="text.secondary">Непривычный эффект глубины, анимации и яркие футуристические акценты.</Typography>
            </Card>
          </Stack>
        </Grid>
      </Grid>
    </AnimatedSection>
  )
}
