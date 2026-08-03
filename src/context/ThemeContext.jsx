import { createContext, useContext, useEffect, useCallback } from 'react'
import { useLocalStorage } from '../hooks/useLocalStorage'
import { STORAGE_KEYS, DEFAULT_SETTINGS, ACCENT_COLORS, FONT_SIZES } from '../constants'

const ThemeContext = createContext(null)

export function ThemeProvider({ children }) {
  const [settings, setSettings] = useLocalStorage(STORAGE_KEYS.SETTINGS, DEFAULT_SETTINGS)

  const theme = settings.theme
  const accentColor = settings.accentColor
  const fontSize = settings.fontSize

  const accentId = ACCENT_COLORS.find((c) => c.value === accentColor)?.id || 'violet'

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    document.documentElement.setAttribute('data-accent', accentId)
    document.documentElement.setAttribute('data-font', fontSize)
  }, [theme, accentId, fontSize])

  const toggleTheme = useCallback(() => {
    setSettings((prev) => ({
      ...prev,
      theme: prev.theme === 'light' ? 'dark' : 'light',
    }))
  }, [setSettings])

  const setTheme = useCallback(
    (newTheme) => setSettings((prev) => ({ ...prev, theme: newTheme })),
    [setSettings]
  )

  const updateSettings = useCallback(
    (updates) => setSettings((prev) => ({ ...prev, ...updates })),
    [setSettings]
  )

  const value = {
    theme,
    settings,
    accentColor,
    fontSize,
    toggleTheme,
    setTheme,
    updateSettings,
    setSettings,
    accentColors: ACCENT_COLORS,
    fontSizes: FONT_SIZES,
  }

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}

export function useTheme() {
  const ctx = useContext(ThemeContext)
  if (!ctx) throw new Error('useTheme must be used within ThemeProvider')
  return ctx
}

export default ThemeContext
