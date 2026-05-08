import { useEffect } from 'react'
import { AnimatePresence } from 'framer-motion'
import { Route, Routes, useLocation } from 'react-router-dom'
import { PageTransition } from './components/common/PageTransition'
import { SiteChrome } from './components/layout/SiteChrome'
import { ArtistSpotlightPage } from './pages/ArtistSpotlightPage'
import { ArchivePage } from './pages/ArchivePage'
import { HomePage } from './pages/HomePage'
import { ViewingRoomPage } from './pages/ViewingRoomPage'

function ScrollToTop() {
  const location = useLocation()

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0 })
  }, [location.pathname])

  return null
}

function AppRoutes() {
  const location = useLocation()
  const tone = location.pathname === '/viewing-room' ? 'dark' : 'light'

  return (
    <SiteChrome tone={tone}>
      <ScrollToTop />
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route
            path="/"
            element={
              <PageTransition>
                <HomePage />
              </PageTransition>
            }
          />
          <Route
            path="/archive"
            element={
              <PageTransition>
                <ArchivePage />
              </PageTransition>
            }
          />
          <Route
            path="/artist"
            element={
              <PageTransition>
                <ArtistSpotlightPage />
              </PageTransition>
            }
          />
          <Route
            path="/viewing-room"
            element={
              <PageTransition>
                <ViewingRoomPage />
              </PageTransition>
            }
          />
        </Routes>
      </AnimatePresence>
    </SiteChrome>
  )
}

export default function App() {
  return <AppRoutes />
}
