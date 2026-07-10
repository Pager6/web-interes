import { ArrowRightLeft, Globe2, ImageIcon, RefreshCcw, Sparkles } from 'lucide-react'
import Button from '@mui/material/Button'
import Card from '@mui/material/Card'
import Grid from '@mui/material/Grid'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import Box from '@mui/material/Box'
import { useSpaceViewModel } from '../viewmodels/useSpaceViewModel'
import { AnimatedSection } from '../components/AnimatedSection'

export function SpaceVaultPage() {
  const { media, error, loading, loadMedia } = useSpaceViewModel()

  return (
    <AnimatedSection>
      <Box sx={{ mb: 4 }}>
        <Typography variant="overline" color="primary.light" sx={{ letterSpacing: 2.5, mb: 1 }}>
          Space Vault
        </Typography>
        <Typography variant="h3" component="h1" gutterBottom>
          Космический архив NASA
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Смотрите удивительную фотографию дня и вдохновляйтесь научным чудом каждый раз.
        </Typography>
      </Box>

      <Grid container spacing={4}>
        <Grid xs={12} lg={7}>
          <Card sx={{ overflow: 'hidden', background: 'rgba(255,255,255,0.05)' }}>
            {loading ? (
              <Box sx={{ p: 6, textAlign: 'center' }}>
                <Typography>Загружаем космос...</Typography>
              </Box>
            ) : error ? (
              <Box sx={{ p: 6, textAlign: 'center' }}>
                <Typography color="error.main">{error}</Typography>
              </Box>
            ) : media ? (
              <>
                <Box sx={{ position: 'relative', minHeight: 360, bgcolor: 'rgba(255,255,255,0.03)' }}>
                  {media.media_type === 'image' ? (
                    <Box component="img" src={media.url} alt={media.title} sx={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  ) : (
                    <Box sx={{ p: 8, display: 'grid', placeItems: 'center', color: 'text.secondary' }}>
                      Видео недоступно в превью
                    </Box>
                  )}
                </Box>
                <Box sx={{ p: 4 }}>
                  <Typography variant="caption" color="primary.light" sx={{ textTransform: 'uppercase', letterSpacing: 2 }}>
                    {media.date}
                  </Typography>
                  <Typography variant="h4" sx={{ my: 2 }}>{media.title}</Typography>
                  <Typography color="text.secondary" sx={{ mb: 3 }}>{media.explanation}</Typography>
                  <Stack direction="row" spacing={3}>
                    <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
                      <ImageIcon size={18} />
                      <Typography color="text.secondary">{media.media_type.toUpperCase()}</Typography>
                    </Stack>
                    <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
                      <Globe2 size={18} />
                      <Typography color="text.secondary">{media.credit}</Typography>
                    </Stack>
                  </Stack>
                </Box>
              </>
            ) : null}
          </Card>
        </Grid>

        <Grid xs={12} lg={5}>
          <Stack spacing={3}>
            <Card sx={{ p: 4, background: 'rgba(255,255,255,0.05)' }}>
              <Typography variant="overline" color="primary.light" sx={{ mb: 2 }}>
                Галактические факты
              </Typography>
              <Typography color="text.secondary" sx={{ mb: 3 }}>
                Каждое фото сегодня — это не просто картинка, а окно в нашу вселенную. Сохрани себе, поделись с друзьями и используй как заставку на рабочем столе.
              </Typography>
              <Stack spacing={2}>
                <Button variant="contained" startIcon={<RefreshCcw size={16} />} onClick={loadMedia}>
                  Обновить космос
                </Button>
                <Button variant="outlined" endIcon={<ArrowRightLeft size={16} />}>
                  Менять вселенную
                </Button>
              </Stack>
            </Card>
            <Card sx={{ p: 3, display: 'flex', alignItems: 'center', gap: 2, background: 'rgba(255,255,255,0.04)' }}>
              <Sparkles size={18} />
              <Typography color="text.secondary">
                Секунду — и ближайшая галактика окажется перед тобой.
              </Typography>
            </Card>
          </Stack>
        </Grid>
      </Grid>
    </AnimatedSection>
  )
}
