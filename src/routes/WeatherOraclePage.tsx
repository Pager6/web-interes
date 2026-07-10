import { Cloud, Droplet, Wind, Zap } from 'lucide-react'
import Box from '@mui/material/Box'
import Card from '@mui/material/Card'
import Grid from '@mui/material/Grid'
import Typography from '@mui/material/Typography'
import Stack from '@mui/material/Stack'
import { useWeatherViewModel } from '../viewmodels/useWeatherViewModel'
import { AnimatedSection } from '../components/AnimatedSection'

export function WeatherOraclePage() {
  const { weather, loading, error, getWeatherIconUrl } = useWeatherViewModel()

  return (
    <AnimatedSection>
      <Box sx={{ mb: 4 }}>
        <Typography variant="overline" color="primary.light" sx={{ letterSpacing: 2.5, mb: 1 }}>
          Weather Oracle
        </Typography>
        <Typography variant="h3" component="h1" gutterBottom>
          Погода города live через Yandex API
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Загружаем прогноз твоего города, точные условия и табло ближайших дней.
        </Typography>
      </Box>

      {loading ? (
        <Card sx={{ p: 4, background: 'rgba(255,255,255,0.05)' }}>
          <Typography>Загрузка прогноза...</Typography>
        </Card>
      ) : error ? (
        <Card sx={{ p: 4, background: 'rgba(255,255,255,0.05)' }}>
          <Typography color="error.main">{error}</Typography>
        </Card>
      ) : weather ? (
        <Grid container spacing={4}>
          <Grid xs={12} lg={6}>
            <Card sx={{ p: 4, background: 'rgba(255,255,255,0.05)' }}>
              <Stack direction="row" sx={{ mb: 3, alignItems: 'center', justifyContent: 'space-between' }}>
                <Box>
                  <Typography variant="subtitle2" color="primary.light" sx={{ textTransform: 'uppercase', letterSpacing: 2 }}>
                    {weather.placeName}
                  </Typography>
                  <Typography variant="h2" sx={{ mt: 1 }}>{weather.fact.temp}°C</Typography>
                  <Typography variant="body2" color="text.secondary">
                    Ощущается как {weather.fact.feels_like}°C
                  </Typography>
                </Box>
                <Box component="img" src={getWeatherIconUrl(weather.fact.icon)} alt={weather.fact.condition} sx={{ width: 104, height: 104 }} />
              </Stack>
              <Typography variant="h5" sx={{ mb: 3 }}>{weather.fact.condition}</Typography>
              <Grid container spacing={2}>
                <Grid xs={6}>
                  <Card sx={{ p: 2, background: 'rgba(255,255,255,0.04)' }}>
                    <Stack direction="row" gap={1} sx={{ mb: 1, alignItems: 'center' }}>
                      <Wind size={18} />
                      <Typography variant="body2" color="text.secondary">Ветер</Typography>
                    </Stack>
                    <Typography variant="h6">{weather.fact.wind_speed} м/с</Typography>
                  </Card>
                </Grid>
                <Grid xs={6}>
                  <Card sx={{ p: 2, background: 'rgba(255,255,255,0.04)' }}>
                    <Stack direction="row" gap={1} sx={{ mb: 1, alignItems: 'center' }}>
                      <Droplet size={18} />
                      <Typography variant="body2" color="text.secondary">Влажность</Typography>
                    </Stack>
                    <Typography variant="h6">{weather.fact.humidity}%</Typography>
                  </Card>
                </Grid>
                <Grid xs={6}>
                  <Card sx={{ p: 2, background: 'rgba(255,255,255,0.04)' }}>
                    <Stack direction="row" gap={1} sx={{ mb: 1, alignItems: 'center' }}>
                      <Cloud size={18} />
                      <Typography variant="body2" color="text.secondary">Облачность</Typography>
                    </Stack>
                    <Typography variant="h6">{weather.fact.condition}</Typography>
                  </Card>
                </Grid>
                <Grid xs={6}>
                  <Card sx={{ p: 2, background: 'rgba(255,255,255,0.04)' }}>
                    <Stack direction="row" gap={1} sx={{ mb: 1, alignItems: 'center' }}>
                      <Zap size={18} />
                      <Typography variant="body2" color="text.secondary">Обновлено</Typography>
                    </Stack>
                    <Typography variant="h6">{weather.lastUpdated}</Typography>
                  </Card>
                </Grid>
              </Grid>
            </Card>
          </Grid>

          <Grid xs={12} lg={6}>
            <Card sx={{ p: 4, background: 'rgba(255,255,255,0.05)' }}>
              <Typography variant="subtitle2" color="primary.light" sx={{ textTransform: 'uppercase', letterSpacing: 2, mb: 3 }}>
                Пятидневный прогноз
              </Typography>
              <Stack spacing={2}>
                {weather.forecasts.map((day) => (
                  <Card key={day.date} sx={{ p: 2, background: 'rgba(255,255,255,0.03)' }}>
                    <Grid container spacing={2} sx={{ alignItems: 'center' }}>
                      <Grid xs={4}>
                        <Typography variant="subtitle2">
                          {new Date(day.date).toLocaleDateString('ru-RU', { weekday: 'short', day: 'numeric', month: 'numeric' })}
                        </Typography>
                      </Grid>
                      <Grid xs={3}>
                        <Box component="img" src={getWeatherIconUrl(day.icon)} alt={day.condition} sx={{ width: 40, height: 40 }} />
                      </Grid>
                      <Grid xs={3}>
                        <Typography>{day.temp_day}° / {day.temp_night}°</Typography>
                      </Grid>
                      <Grid xs={2}>
                        <Typography color="text.secondary">{day.condition}</Typography>
                      </Grid>
                    </Grid>
                  </Card>
                ))}
              </Stack>
            </Card>
          </Grid>
        </Grid>
      ) : null}
    </AnimatedSection>
  )
}
