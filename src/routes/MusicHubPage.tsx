import { ListMusic, PauseCircle, PlayCircle } from 'lucide-react'
import Button from '@mui/material/Button'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import Grid from '@mui/material/Grid'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import Box from '@mui/material/Box'
import { AnimatedSection } from '../components/AnimatedSection'
import { useMusicHubViewModel } from '../viewmodels/useMusicHubViewModel'

export function MusicHubPage() {
  const { tracks, currentTrack, setCurrentTrack, playback, togglePlayback, progress, timeLabel, trackSummary } = useMusicHubViewModel()

  return (
    <AnimatedSection>
      <Box sx={{ mb: 4 }}>
        <Typography variant="overline" color="primary.light" sx={{ letterSpacing: 2.5, mb: 1 }}>
          Music Hub
        </Typography>
        <Typography variant="h3" component="h1" gutterBottom>
          Плейлист, который звучит как презентация.
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Аналог Яндекс.Музыки в премиальном интерфейсе. Выбирай трек, начни воспроизведение и смотри, как пространство оживает.
        </Typography>
      </Box>

      <Grid container spacing={4}>
        <Grid xs={12} lg={7}>
          <Card sx={{ p: 4, background: 'rgba(255,255,255,0.05)' }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 3 }}>
              <ListMusic size={22} />
              <Box>
                <Typography variant="overline" color="primary.light">
                  Текущий трек
                </Typography>
                <Typography variant="h5" sx={{ fontWeight: 700 }}>
                  {currentTrack.title}
                </Typography>
              </Box>
            </Box>

            <Box sx={{ position: 'relative', borderRadius: 4, height: 320, mb: 3, overflow: 'hidden', background: `radial-gradient(circle at top left, ${currentTrack.accent}, rgba(16, 24, 67, 0.2))` }}>
              <Box sx={{ position: 'absolute', inset: 20, borderRadius: 4, border: '1px solid rgba(255,255,255,0.08)', background: 'rgba(255,255,255,0.04)' }} />
              <Box sx={{ position: 'absolute', inset: 20, display: 'flex', alignItems: 'flex-end', p: 4 }}>
                <Typography variant="button" sx={{ color: 'text.secondary' }}>
                  Now playing
                </Typography>
              </Box>
            </Box>

            <CardContent sx={{ p: 0, mb: 3 }}>
              <Typography color="text.secondary" sx={{ mb: 1 }}>
                {trackSummary}
              </Typography>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <Box sx={{ flex: 1, height: 12, borderRadius: 99, bgcolor: 'rgba(255,255,255,0.1)' }}>
                  <Box sx={{ width: `${progress}%`, height: '100%', borderRadius: 99, bgcolor: 'primary.main' }} />
                </Box>
                <Typography variant="body2" color="text.secondary">
                  {timeLabel}
                </Typography>
              </Box>
            </CardContent>

            <Box>
              <Button variant="contained" startIcon={playback ? <PauseCircle size={18} /> : <PlayCircle size={18} />} onClick={togglePlayback}>
                {playback ? 'Пауза' : 'Воспроизвести'}
              </Button>
            </Box>
          </Card>
        </Grid>

        <Grid xs={12} lg={5}>
          <Card sx={{ p: 4, background: 'rgba(255,255,255,0.05)' }}>
            <Typography variant="overline" color="primary.light" sx={{ mb: 3 }}>
              Плейлист
            </Typography>
            <Stack spacing={2}>
              {tracks.map((track) => (
                <Button
                  key={track.id}
                  onClick={() => setCurrentTrack(track)}
                  variant={track.id === currentTrack.id ? 'contained' : 'outlined'}
                  fullWidth
                  sx={{ justifyContent: 'space-between', borderRadius: 3, py: 2, bgcolor: track.id === currentTrack.id ? 'primary.main' : 'rgba(255,255,255,0.05)', color: track.id === currentTrack.id ? 'common.white' : 'text.primary' }}
                >
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                    <Box sx={{ width: 44, height: 44, borderRadius: 2, bgcolor: track.accent }} />
                    <Box sx={{ textAlign: 'left' }}>
                      <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>{track.title}</Typography>
                      <Typography variant="body2" color="text.secondary">{track.artist}</Typography>
                    </Box>
                  </Box>
                  <Typography variant="body2" color="text.secondary">
                    {Math.floor(track.duration / 60)}:{(track.duration % 60).toString().padStart(2, '0')}
                  </Typography>
                </Button>
              ))}
            </Stack>
          </Card>
        </Grid>
      </Grid>
    </AnimatedSection>
  )
}
