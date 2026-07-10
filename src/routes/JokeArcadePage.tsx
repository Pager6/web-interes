import { Dice3, RefreshCcw, Smile } from 'lucide-react'
import Button from '@mui/material/Button'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import Grid from '@mui/material/Grid'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import Box from '@mui/material/Box'
import { useJokeViewModel } from '../viewmodels/useJokeViewModel'
import { AnimatedSection } from '../components/AnimatedSection'

function DiceFace({ value, rolling }: { value: number | null; rolling: boolean }) {
  const pips = [
    [],
    [5],
    [1, 9],
    [1, 5, 9],
    [1, 3, 7, 9],
    [1, 3, 5, 7, 9],
    [1, 3, 4, 6, 7, 9]
  ][value || 0]

  return (
    <Box sx={{ width: 120, height: 120, borderRadius: 4, p: 2, display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gridTemplateRows: 'repeat(3,1fr)', gap: 1, bgcolor: 'background.paper', border: '1px solid rgba(255,255,255,0.14)', boxShadow: '0 20px 40px rgba(0,0,0,0.16)', transform: rolling ? 'translateY(-2px)' : 'none', transition: 'transform 0.3s ease' }}>
      {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((position) => (
        <Box key={position} sx={{ width: 14, height: 14, borderRadius: '50%', bgcolor: pips.includes(position) ? 'primary.main' : 'rgba(255,255,255,0.15)', opacity: pips.includes(position) ? 1 : 0.3, placeSelf: 'center' }} />
      ))}
    </Box>
  )
}

export function JokeArcadePage() {
  const { typedText, loading, rolling, diceValue, error, loadJoke, rollDice } = useJokeViewModel()

  return (
    <AnimatedSection>
      <Box sx={{ mb: 4 }}>
        <Typography variant="overline" color="primary.light" sx={{ letterSpacing: 2, mb: 1 }}>
          Joke Arcade
        </Typography>
        <Typography variant="h3" component="h1" gutterBottom>
          Шутка с эффектом клавиатуры и броском кости.
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Каждое новое настроение приходит плавно: от загрузки до наполненного шуткой экрана.
        </Typography>
      </Box>

      <Grid container spacing={4}>
        <Grid size={{ xs: 12, lg: 7 }}>
          <Card sx={{ p: 4, minHeight: 420, background: 'rgba(255,255,255,0.05)' }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 3 }}>
              <Smile size={24} />
              <Box>
                <Typography variant="h6">Готово к смеху?</Typography>
                <Typography variant="body2" color="text.secondary">
                  Нажми на кнопку и наблюдай, как шутка печатается на экране.
                </Typography>
              </Box>
            </Box>

            <Box sx={{ minHeight: 220, p: 5, borderRadius: 4, bgcolor: 'background.default', border: '1px solid rgba(255,255,255,0.08)', mb: 3 }}>
              {loading ? (
                <Stack direction="row" spacing={2} sx={{ alignItems: 'center', justifyContent: 'center', height: '100%' }}>
                  <Box sx={{ width: 24, height: 24, border: '3px solid rgba(255,255,255,0.15)', borderTopColor: '#8fd2ff', borderRadius: '50%', animation: 'spin 1s linear infinite' }} />
                  <Typography>Генерируем новую шутку...</Typography>
                </Stack>
              ) : error ? (
                <Typography color="error.main">{error}</Typography>
              ) : (
                <Typography variant="body1" sx={{ whiteSpace: 'pre-wrap', lineHeight: 1.8 }}>
                  {typedText || 'Нажми на кнопку, и шутка появится здесь...'}
                  <Box component="span" sx={{ display: 'inline-block', width: 2, height: '1.1em', bgcolor: 'primary.main', ml: 0.8, verticalAlign: 'middle', animation: 'blink 1.1s infinite ease-in-out' }} />
                </Typography>
              )}
            </Box>

            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
              <Button variant="contained" startIcon={<RefreshCcw size={16} />} onClick={loadJoke}>
                Новая шутка
              </Button>
              <Button variant="outlined" startIcon={<Dice3 size={16} />} onClick={rollDice}>
                Бросить кости
              </Button>
            </Stack>

            <Box sx={{ mt: 4, display: 'grid', gap: 2, placeItems: 'center' }}>
              <Typography variant="overline" color="text.secondary">
                Результат броска
              </Typography>
              <DiceFace value={diceValue} rolling={rolling} />
              <Typography variant="subtitle1" color="text.secondary">
                {diceValue ? `Выпало: ${diceValue}` : 'Нажми «Бросить кости»'}
              </Typography>
            </Box>
          </Card>
        </Grid>

        <Grid xs={12} lg={5}>
          <Card sx={{ p: 4, background: 'rgba(255,255,255,0.05)' }}>
            <Typography variant="overline" color="primary.light" sx={{ mb: 2 }}>
              Лучшая часть
            </Typography>
            <Typography color="text.secondary" sx={{ mb: 3 }}>
              Каждая шутка — это небольшое цифровое представление. Тут важна атмосфера: плавные переходы, свет и звук идеи.
            </Typography>
            <Stack spacing={2}>
              <Card sx={{ p: 2, borderRadius: 3, bgcolor: 'background.default' }}>
                <Typography variant="subtitle2" color="text.secondary">Совет 1:</Typography>
                <Typography>Сделай паузу и прочитай шутку вслух.</Typography>
              </Card>
              <Card sx={{ p: 2, borderRadius: 3, bgcolor: 'background.default' }}>
                <Typography variant="subtitle2" color="text.secondary">Совет 2:</Typography>
                <Typography>Если хочешь, качни настроение новым треком в Music Hub.</Typography>
              </Card>
              <Card sx={{ p: 2, borderRadius: 3, bgcolor: 'background.default' }}>
                <Typography variant="subtitle2" color="text.secondary">Совет 3:</Typography>
                <Typography>Лучшая шутка — та, которая звучит вокруг тебя.</Typography>
              </Card>
            </Stack>
          </Card>
        </Grid>
      </Grid>
    </AnimatedSection>
  )
}
