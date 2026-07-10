import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import { AppShell } from './components/AppShell'
import { HomePage } from './routes/HomePage'
import { TimeBazaarPage } from './routes/TimeBazaarPage'
import { WeatherOraclePage } from './routes/WeatherOraclePage'
import { JokeArcadePage } from './routes/JokeArcadePage'
import { MusicHubPage } from './routes/MusicHubPage'
import { SpaceVaultPage } from './routes/SpaceVaultPage'
import { CryptoLabPage } from './routes/CryptoLabPage'
import { TravelPortalPage } from './routes/TravelPortalPage'
import { RitualsPage } from './routes/RitualsPage'
import { FocusBoosterPage } from './routes/FocusBoosterPage'
import { SoundSpaPage } from './routes/SoundSpaPage'
import { NotFoundPage } from './routes/NotFoundPage'

function AnimatedRoutes() {
  const location = useLocation()

  return (
    <AnimatePresence mode="wait" initial={false}>
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<HomePage />} />
        <Route path="/time-bazaar" element={<TimeBazaarPage />} />
        <Route path="/weather-oracle" element={<WeatherOraclePage />} />
        <Route path="/joke-arcade" element={<JokeArcadePage />} />
        <Route path="/music-hub" element={<MusicHubPage />} />
        <Route path="/space-vault" element={<SpaceVaultPage />} />
        <Route path="/crypto-lab" element={<CryptoLabPage />} />
        <Route path="/travel-portal" element={<TravelPortalPage />} />
        <Route path="/rituals" element={<RitualsPage />} />
        <Route path="/focus-booster" element={<FocusBoosterPage />} />
        <Route path="/sound-spa" element={<SoundSpaPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </AnimatePresence>
  )
}

function App() {
  return (
    <BrowserRouter>
      <AppShell>
        <AnimatedRoutes />
      </AppShell>
    </BrowserRouter>
  )
}

export default App
