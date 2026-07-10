import type { ReactNode } from 'react'
import { Link, useLocation } from 'react-router-dom'
import AppBar from '@mui/material/AppBar'
import Toolbar from '@mui/material/Toolbar'
import Typography from '@mui/material/Typography'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Container from '@mui/material/Container'
import Stack from '@mui/material/Stack'

const navItems = [
  { label: 'Главная', to: '/' },
  { label: 'Погода', to: '/weather-oracle' },
  { label: 'Время', to: '/time-bazaar' },
  { label: 'Шутки', to: '/joke-arcade' },
  { label: 'Музыка', to: '/music-hub' },
  { label: 'Фокус', to: '/focus-booster' },
  { label: 'Звуки', to: '/sound-spa' },
  { label: 'Космос', to: '/space-vault' },
  { label: 'Крипто', to: '/crypto-lab' },
  { label: 'Путешествия', to: '/travel-portal' },
  { label: 'Ритуалы', to: '/rituals' }
]

interface AppShellProps {
  children: ReactNode
}

export function AppShell({ children }: AppShellProps) {
  const location = useLocation()

  return (
    <Box sx={{ minHeight: '100vh', backgroundColor: 'background.default' }}>
      <AppBar position="sticky" color="transparent" elevation={0} sx={{ backdropFilter: 'blur(18px)', borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
        <Container maxWidth="xl">
          <Toolbar disableGutters sx={{ py: 1.5, display: 'flex', justifyContent: 'space-between', gap: 2 }}>
            <Stack direction="row" spacing={2} sx={{ alignItems: 'center' }}>
              <Box sx={{ width: 46, height: 46, borderRadius: 3, display: 'grid', placeItems: 'center', bgcolor: 'primary.main', color: 'common.white', fontWeight: 700, fontSize: 18 }}>
                P
              </Box>
              <Box>
                <Typography variant="subtitle2" color="common.white" sx={{ fontWeight: 700 }}>
                  Pogoda Lab
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  Премиальный портал, где каждый раздел ощущается как новая презентация
                </Typography>
              </Box>
            </Stack>
 
            <Stack direction="row" spacing={1} sx={{ flexWrap: 'wrap', justifyContent: 'flex-end' }}>
              {navItems.map((item) => {
                const active = location.pathname === item.to
                return (
                  <Button
                    key={item.to}
                    component={Link}
                    to={item.to}
                    variant={active ? 'contained' : 'text'}
                    color={active ? 'primary' : 'inherit'}
                    sx={{
                      borderRadius: 99,
                      textTransform: 'none',
                      px: 2,
                      py: 1,
                      color: active ? 'common.white' : 'text.secondary',
                      bgcolor: active ? 'primary.main' : 'transparent',
                      '&:hover': {
                        bgcolor: active ? 'primary.dark' : 'rgba(255,255,255,0.08)'
                      }
                    }}
                  >
                    {item.label}
                  </Button>
                )
              })}
            </Stack>
          </Toolbar>
        </Container>
      </AppBar>

      <Container component="main" maxWidth="xl" sx={{ py: 4 }}>
        {children}
      </Container>

      <Box component="footer" sx={{ pt: 4, pb: 5, px: { xs: 0, md: 2 }, borderTop: '1px solid rgba(255,255,255,0.08)', color: 'text.secondary' }}>
        <Container maxWidth="xl" sx={{ display: 'flex', gap: 3, flexWrap: 'wrap', justifyContent: 'space-between' }}>
          <Typography variant="body2">
            <strong>Pogoda Lab</strong> — коллекция забавных и полезных инструментов, созданных для драйва и удобства.
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Погода работает через Yandex API, а остальные разделы добавляют атмосферу и интерактив.
          </Typography>
        </Container>
      </Box>
    </Box>
  )
}
