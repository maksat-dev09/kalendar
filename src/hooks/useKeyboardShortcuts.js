import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useCalendar } from '../context/CalendarContext'
import { useTheme } from '../context/ThemeContext'

export function useKeyboardShortcuts() {
  const navigate = useNavigate()
  const { openCreateModal, goToToday, setSearchQuery } = useCalendar()
  const { toggleTheme } = useTheme()

  useEffect(() => {
    const handler = (e) => {
      const tag = document.activeElement?.tagName
      const isEditing = tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT'

      // Ctrl/Cmd shortcuts work everywhere
      if (e.ctrlKey || e.metaKey) {
        switch (e.key.toLowerCase()) {
          case 'k':
            e.preventDefault()
            // Focus search input
            document.querySelector('input[type="search"]')?.focus()
            break
          case 'n':
            if (!isEditing) {
              e.preventDefault()
              openCreateModal()
            }
            break
          case 't':
            if (!isEditing) {
              e.preventDefault()
              goToToday()
              navigate('/calendar')
            }
            break
          case 'd':
            if (!isEditing) {
              e.preventDefault()
              toggleTheme()
            }
            break
        }
        return
      }

      if (isEditing) return

      // Single-key shortcuts
      switch (e.key) {
        case 'Escape':
          setSearchQuery('')
          document.activeElement?.blur()
          break
      }
    }

    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [openCreateModal, goToToday, toggleTheme, navigate, setSearchQuery])
}
