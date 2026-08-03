import { useState, useEffect } from 'react'
import { BrowserRouter, Routes, Route, useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ThemeProvider } from './context/ThemeContext'
import { CalendarProvider } from './context/CalendarContext'
import { CalculatorProvider } from './context/CalculatorContext'
import Sidebar from './components/Sidebar/Sidebar'
import Navbar from './components/Navbar/Navbar'
import Footer from './components/Footer/Footer'
import Notifications from './components/Notifications/Notifications'
import EventModal from './components/EventModal/EventModal'
import Dashboard from './pages/Dashboard/Dashboard'
import CalendarPage from './pages/Calendar/Calendar'
import CalculatorPage from './pages/Calculator/Calculator'
import SettingsPage from './pages/Settings/Settings'
import AboutPage from './pages/About/About'
import NotFound from './pages/NotFound/NotFound'
import { useLocalStorage } from './hooks/useLocalStorage'
import { useMediaQuery } from './hooks/useLocalStorage'
import { useKeyboardShortcuts } from './hooks/useKeyboardShortcuts'
import { STORAGE_KEYS } from './constants'
import styles from './styles/layout.module.scss'

function AppLayout() {
  const [sidebarCollapsed, setSidebarCollapsed] = useLocalStorage(STORAGE_KEYS.SIDEBAR, false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const isMobile = useMediaQuery('(max-width: 768px)')

  useEffect(() => {
    if (!isMobile) setMobileOpen(false)
  }, [isMobile])

  // Global keyboard shortcuts — imported lazily to avoid circular deps
  useEffect(() => {
    const handler = (e) => {
      const tag = document.activeElement?.tagName
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return

      if (e.ctrlKey || e.metaKey) {
        switch (e.key.toLowerCase()) {
          case 'b':
            e.preventDefault()
            isMobile ? setMobileOpen((o) => !o) : setSidebarCollapsed((c) => !c)
            break
        }
      }
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [isMobile, setSidebarCollapsed])

  const handleToggle = () => {
    if (isMobile) {
      setMobileOpen((o) => !o)
    } else {
      setSidebarCollapsed((c) => !c)
    }
  }

  const collapsed = isMobile ? false : sidebarCollapsed

  useKeyboardShortcuts()

  return (
    <div className={styles.layout}>
      <Sidebar
        collapsed={collapsed}
        onToggle={handleToggle}
        mobileOpen={mobileOpen}
        onMobileClose={() => setMobileOpen(false)}
      />
      <div className={`${styles.main} ${collapsed ? styles.mainCollapsed : ''}`}>
        <Navbar collapsed={collapsed} onMenuClick={handleToggle} />
        <main className={styles.content} id="main-content">
          <AnimatePresence mode="wait">
            <Routes>
              <Route
                path="/"
                element={
                  <PageWrapper>
                    <Dashboard />
                  </PageWrapper>
                }
              />
              <Route
                path="/calendar"
                element={
                  <PageWrapper>
                    <CalendarPage />
                  </PageWrapper>
                }
              />
              <Route
                path="/calculator"
                element={
                  <PageWrapper>
                    <CalculatorPage />
                  </PageWrapper>
                }
              />
              <Route
                path="/settings"
                element={
                  <PageWrapper>
                    <SettingsPage />
                  </PageWrapper>
                }
              />
              <Route
                path="/about"
                element={
                  <PageWrapper>
                    <AboutPage />
                  </PageWrapper>
                }
              />
              <Route
                path="*"
                element={
                  <PageWrapper>
                    <NotFound />
                  </PageWrapper>
                }
              />
            </Routes>
          </AnimatePresence>
        </main>
        <Footer />
      </div>
      <EventModal />
      <Notifications />
    </div>
  )
}

function PageWrapper({ children }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.25, ease: [0.4, 0, 0.2, 1] }}
    >
      {children}
    </motion.div>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <ThemeProvider>
        <CalendarProvider>
          <CalculatorProvider>
            <AppLayout />
          </CalculatorProvider>
        </CalendarProvider>
      </ThemeProvider>
    </BrowserRouter>
  )
}
