import { ArrowUpRight, CircleDollarSign, RefreshCcw } from 'lucide-react'
import Button from '@mui/material/Button'
import Card from '@mui/material/Card'
import Grid from '@mui/material/Grid'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import Box from '@mui/material/Box'
import { useCryptoViewModel } from '../viewmodels/useCryptoViewModel'
import { AnimatedSection } from '../components/AnimatedSection'

export function CryptoLabPage() {
  const { quotes, loading, error, loadQuotes } = useCryptoViewModel()

  return (
    <AnimatedSection>
      <Box sx={{ mb: 4 }}>
        <Typography variant="overline" color="primary.light" sx={{ letterSpacing: 2.5, mb: 1 }}>
          Crypto Lab
        </Typography>
        <Typography variant="h3" component="h1" gutterBottom>
          Текущие курсы криптовалют
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Сравни рублёвую и долларовую цену Bitcoin, Ether и BNB за считанные секунды.
        </Typography>
      </Box>

      <Card sx={{ p: 4, mb: 4, background: 'rgba(255,255,255,0.05)' }}>
        <Stack direction={{ xs: 'column', md: 'row' }} spacing={2} sx={{ justifyContent: 'space-between', alignItems: 'center' }}>
          <Stack direction="row" spacing={2}>
            <Button variant="contained" startIcon={<RefreshCcw size={16} />} onClick={loadQuotes}>
              Обновить курсы
            </Button>
            <Button variant="outlined" endIcon={<ArrowUpRight size={16} />}>
              Анализ рынка
            </Button>
          </Stack>
          <Stack direction="row" spacing={2}>
            <Card sx={{ p: 2, background: 'rgba(109,208,255,0.12)' }}>
              <Typography variant="body2" color="text.secondary">Прозрачность</Typography>
              <Typography variant="h6">Чёткие курсы</Typography>
            </Card>
            <Card sx={{ p: 2, background: 'rgba(255,255,255,0.05)' }}>
              <Typography variant="body2" color="text.secondary">Обновление</Typography>
              <Typography variant="h6">Каждый визит</Typography>
            </Card>
            <Card sx={{ p: 2, background: 'rgba(255,255,255,0.05)' }}>
              <Typography variant="body2" color="text.secondary">Интеграция</Typography>
              <Typography variant="h6">Coingecko API</Typography>
            </Card>
          </Stack>
        </Stack>
      </Card>

      {loading ? (
        <Card sx={{ p: 4, background: 'rgba(255,255,255,0.05)' }}>
          <Typography>Собираем цены...</Typography>
        </Card>
      ) : error ? (
        <Card sx={{ p: 4, background: 'rgba(255,255,255,0.05)' }}>
          <Typography color="error.main">{error}</Typography>
        </Card>
      ) : (
        <Grid container spacing={3}>
          {quotes.map((quote) => (
            <Grid size={{ xs: 12, md: 4 }} key={quote.id}>
              <Card sx={{ p: 4, background: 'rgba(255,255,255,0.05)' }}>
                  <Stack direction="row" sx={{ mb: 3, justifyContent: 'space-between', alignItems: 'center' }}>
                  <Box>
                      <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>{quote.label}</Typography>
                    <Typography variant="body2" color="text.secondary">{quote.symbol}</Typography>
                  </Box>
                  <CircleDollarSign size={26} />
                </Stack>
                <Stack spacing={2}>
                  <Box>
                    <Typography variant="body2" color="text.secondary">USD</Typography>
                    <Typography variant="h5">${quote.rate_usd.toFixed(2)}</Typography>
                  </Box>
                  <Box>
                    <Typography variant="body2" color="text.secondary">RUB</Typography>
                    <Typography variant="h5">{quote.rate_rub.toFixed(0)}₽</Typography>
                  </Box>
                  <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
                    <ArrowUpRight size={16} />
                    <Typography variant="body2" color="text.secondary">{quote.change24h.toFixed(2)}%</Typography>
                  </Stack>
                </Stack>
              </Card>
            </Grid>
          ))}
        </Grid>
      )}
    </AnimatedSection>
  )
}
