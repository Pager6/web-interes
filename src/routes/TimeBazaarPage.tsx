import { ArrowRight, Gift, PlayCircle, ShieldCheck, Timer } from 'lucide-react'
import Button from '@mui/material/Button'
import Card from '@mui/material/Card'
import Grid from '@mui/material/Grid'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import Box from '@mui/material/Box'
import { useTimeGateViewModel } from '../viewmodels/useTimeGateViewModel'
import { AnimatedSection } from '../components/AnimatedSection'

export function TimeBazaarPage() {
  const {
    currentStep,
    totalPaid,
    progress,
    canReveal,
    message,
    watchAd,
    makePayment,
    currentTime,
    nextHint
  } = useTimeGateViewModel()

  return (
    <AnimatedSection>
      <Box sx={{ mb: 4 }}>
        <Typography variant="overline" color="primary.light" sx={{ letterSpacing: 2.5, mb: 1 }}>
          Time Bazaar
        </Typography>
        <Typography variant="h3" component="h1" gutterBottom>
          Хочешь узнать время? Сначала выкупи его.
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Главная фишка здесь — шуточный магазин времени. Либо оплати небольшие сборы, либо смотри рекламу и сразу получай откровение.
        </Typography>
      </Box>

      <Grid container spacing={4}>
        <Grid xs={12} lg={8}>
          <Card sx={{ p: 4, background: 'rgba(255,255,255,0.05)' }}>
            <Stack spacing={4}>
              <Stack direction="row" gap={2} sx={{ alignItems: 'center' }}>
                <Timer size={24} />
                <Box>
                  <Typography variant="h6">Пошаговое раскрытие</Typography>
                  <Typography variant="body2" color="text.secondary">
                    Пополни погоду, чтобы открыть точный момент.
                  </Typography>
                </Box>
              </Stack>

              <Box>
                <Typography variant="subtitle2" color="text.secondary" sx={{ mb: 1 }}>
                  Прогресс доступа
                </Typography>
                <Box sx={{ height: 12, borderRadius: 99, background: 'rgba(255,255,255,0.08)', overflow: 'hidden' }}>
                  <Box sx={{ width: `${progress}%`, height: '100%', background: 'linear-gradient(135deg, #78c5ff, #4e83ff)' }} />
                </Box>
                <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                  {progress}%
                </Typography>
              </Box>

              <Grid container spacing={2}>
                <Grid xs={12} md={6}>
                  <Card sx={{ p: 3, background: 'rgba(255,255,255,0.04)' }}>
                    <Typography variant="h3" sx={{ fontWeight: 700 }}>
                      {canReveal ? currentTime : '??:??:??'}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {canReveal ? 'Точное время раскрыто' : 'Время в режиме ожидания'}
                    </Typography>
                  </Card>
                </Grid>
                <Grid xs={12} md={6}>
                  <Stack spacing={2}>
                    <Button variant="contained" onClick={makePayment} disabled={!currentStep} fullWidth>
                      {currentStep ? `Заплатить ${currentStep.amount}₽` : 'Время уже открыто'}
                    </Button>
                    <Button variant="outlined" endIcon={<PlayCircle size={18} />} onClick={watchAd} fullWidth>
                      Посмотреть рекламу вместо оплаты
                    </Button>
                  </Stack>
                </Grid>
              </Grid>

              <Grid container spacing={2}>
                <Grid xs={12} md={4}>
                  <Card sx={{ p: 3, background: 'rgba(255,255,255,0.04)' }}>
                    <Typography variant="subtitle2" color="text.secondary">Статус</Typography>
                    <Typography>{message}</Typography>
                  </Card>
                </Grid>
                <Grid xs={12} md={4}>
                  <Card sx={{ p: 3, background: 'rgba(255,255,255,0.04)' }}>
                    <Typography variant="subtitle2" color="text.secondary">Итого</Typography>
                    <Typography>{totalPaid} ₽</Typography>
                  </Card>
                </Grid>
                <Grid xs={12} md={4}>
                  <Card sx={{ p: 3, background: 'rgba(255,255,255,0.04)' }}>
                    <Typography variant="subtitle2" color="text.secondary">Следующий шаг</Typography>
                    <Typography>{nextHint}</Typography>
                  </Card>
                </Grid>
              </Grid>
            </Stack>
          </Card>
        </Grid>

        <Grid xs={12} lg={4}>
          <Stack spacing={3}>
            <Card sx={{ p: 4, background: 'rgba(255,255,255,0.05)' }}>
              <Typography variant="overline" color="primary.light" sx={{ mb: 2 }}>
                Совет
              </Typography>
              <Typography color="text.secondary">
                Если хочешь получить время быстро, посмотри рекламу. Но покупка делает твой прогресс особенно стильным.
              </Typography>
            </Card>
            <Stack spacing={2}>
              <Card sx={{ p: 3, display: 'flex', alignItems: 'center', gap: 2, background: 'rgba(255,255,255,0.04)' }}>
                <ShieldCheck size={18} />
                <Typography>Безопасный путь</Typography>
              </Card>
              <Card sx={{ p: 3, display: 'flex', alignItems: 'center', gap: 2, background: 'rgba(255,255,255,0.04)' }}>
                <Gift size={18} />
                <Typography>Бонусный сюрприз</Typography>
              </Card>
              <Card sx={{ p: 3, display: 'flex', alignItems: 'center', gap: 2, background: 'rgba(255,255,255,0.04)' }}>
                <ArrowRight size={18} />
                <Typography>Прозрачные шаги</Typography>
              </Card>
            </Stack>
          </Stack>
        </Grid>
      </Grid>
    </AnimatedSection>
  )
}
