import { createContext, useContext, useCallback, useMemo, useState } from 'react'
import { useLocalStorage } from '../hooks/useLocalStorage'
import { useDebounce } from '../hooks/useLocalStorage'
import { STORAGE_KEYS, VIEWS } from '../constants'
import { generateId } from '../services/storage'
import { filterEvents, validateEvent } from '../utils/eventHelpers'

const CalendarContext = createContext(null)

export function CalendarProvider({ children }) {
  const [events, setEvents] = useLocalStorage(STORAGE_KEYS.EVENTS, [])
  const [currentDate, setCurrentDate] = useState(new Date())
  const [view, setView] = useLocalStorage(STORAGE_KEYS.VIEW, VIEWS.MONTH)
  const [filters, setFilters] = useState({
    search: '',
    category: '',
    color: '',
    date: '',
    upcoming: false,
    completed: false,
  })
  const [searchQuery, setSearchQuery] = useState('')
  const debouncedSearch = useDebounce(searchQuery, 200)

  const [modalOpen, setModalOpen] = useState(false)
  const [editingEvent, setEditingEvent] = useState(null)
  const [selectedDate, setSelectedDate] = useState(null)
  const [draggedEvent, setDraggedEvent] = useState(null)
  const [notifications, setNotifications] = useState([])

  const activeFilters = useMemo(
    () => ({ ...filters, search: debouncedSearch }),
    [filters, debouncedSearch]
  )

  const filteredEvents = useMemo(
    () => filterEvents(events, activeFilters),
    [events, activeFilters]
  )

  const addNotification = useCallback((message, type = 'info') => {
    const id = generateId()
    setNotifications((prev) => [...prev, { id, message, type }])
    setTimeout(() => {
      setNotifications((prev) => prev.filter((n) => n.id !== id))
    }, 4000)
  }, [])

  const addEvent = useCallback(
    (eventData) => {
      const errors = validateEvent(eventData)
      if (Object.keys(errors).length) return { success: false, errors }

      const event = { ...eventData, id: generateId(), createdAt: new Date().toISOString() }
      setEvents((prev) => [...prev, event])
      addNotification(`Event "${event.title}" created`, 'success')
      return { success: true, event }
    },
    [setEvents, addNotification]
  )

  const updateEvent = useCallback(
    (id, updates) => {
      const errors = validateEvent({ ...events.find((e) => e.id === id), ...updates })
      if (Object.keys(errors).length) return { success: false, errors }

      setEvents((prev) => prev.map((e) => (e.id === id ? { ...e, ...updates } : e)))
      addNotification('Event updated', 'success')
      return { success: true }
    },
    [events, setEvents, addNotification]
  )

  const deleteEvent = useCallback(
    (id) => {
      setEvents((prev) => prev.filter((e) => e.id !== id))
      addNotification('Event deleted', 'info')
    },
    [setEvents, addNotification]
  )

  const moveEvent = useCallback(
    (eventId, newDate) => {
      setEvents((prev) =>
        prev.map((e) =>
          e.id === eventId ? { ...e, date: newDate.toISOString().split('T')[0] } : e
        )
      )
      addNotification('Event moved', 'success')
    },
    [setEvents, addNotification]
  )

  const openCreateModal = useCallback((date = new Date()) => {
    setEditingEvent(null)
    setSelectedDate(date)
    setModalOpen(true)
  }, [])

  const openEditModal = useCallback((event) => {
    setEditingEvent(event)
    setSelectedDate(null)
    setModalOpen(true)
  }, [])

  const closeModal = useCallback(() => {
    setModalOpen(false)
    setEditingEvent(null)
    setSelectedDate(null)
  }, [])

  const goToToday = useCallback(() => setCurrentDate(new Date()), [])
  const goNext = useCallback(() => {
    setCurrentDate((d) => {
      if (view === VIEWS.MONTH) return new Date(d.getFullYear(), d.getMonth() + 1, 1)
      if (view === VIEWS.WEEK) {
        const next = new Date(d)
        next.setDate(next.getDate() + 7)
        return next
      }
      const next = new Date(d)
      next.setDate(next.getDate() + 1)
      return next
    })
  }, [view])

  const goPrev = useCallback(() => {
    setCurrentDate((d) => {
      if (view === VIEWS.MONTH) return new Date(d.getFullYear(), d.getMonth() - 1, 1)
      if (view === VIEWS.WEEK) {
        const prev = new Date(d)
        prev.setDate(prev.getDate() - 7)
        return prev
      }
      const prev = new Date(d)
      prev.setDate(prev.getDate() - 1)
      return prev
    })
  }, [view])

  const updateFilter = useCallback((key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }))
  }, [])

  const clearFilters = useCallback(() => {
    setFilters({ search: '', category: '', color: '', date: '', upcoming: false, completed: false })
    setSearchQuery('')
  }, [])

  const value = {
    events,
    filteredEvents,
    currentDate,
    setCurrentDate,
    view,
    setView,
    filters,
    searchQuery,
    setSearchQuery,
    updateFilter,
    clearFilters,
    modalOpen,
    editingEvent,
    selectedDate,
    draggedEvent,
    setDraggedEvent,
    notifications,
    addEvent,
    updateEvent,
    deleteEvent,
    moveEvent,
    openCreateModal,
    openEditModal,
    closeModal,
    goToToday,
    goNext,
    goPrev,
  }

  return <CalendarContext.Provider value={value}>{children}</CalendarContext.Provider>
}

export function useCalendar() {
  const ctx = useContext(CalendarContext)
  if (!ctx) throw new Error('useCalendar must be used within CalendarProvider')
  return ctx
}

export default CalendarContext
