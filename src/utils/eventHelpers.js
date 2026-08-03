import { parseISO, isSameDay, isAfter, isBefore, startOfDay, endOfDay } from 'date-fns'
import { isEventUpcoming, isEventCompleted, sortEventsByDate } from './dateHelpers'

export function filterEvents(events, filters) {
  let result = [...events]

  if (filters.search) {
    const q = filters.search.toLowerCase()
    result = result.filter(
      (e) =>
        e.title.toLowerCase().includes(q) ||
        (e.description && e.description.toLowerCase().includes(q)) ||
        (e.category && e.category.toLowerCase().includes(q))
    )
  }

  if (filters.category) {
    result = result.filter((e) => e.category === filters.category)
  }

  if (filters.color) {
    result = result.filter((e) => e.color === filters.color)
  }

  if (filters.date) {
    result = result.filter((e) => isSameDay(parseISO(e.date), parseISO(filters.date)))
  }

  if (filters.upcoming) {
    result = result.filter((e) => isEventUpcoming(e))
  }

  if (filters.completed) {
    result = result.filter((e) => isEventCompleted(e))
  }

  return sortEventsByDate(result)
}

export function getTodayEvents(events) {
  const today = new Date()
  return sortEventsByDate(
    events.filter((e) => isSameDay(parseISO(e.date), today))
  )
}

export function getUpcomingEvents(events, limit = 5) {
  const now = new Date()
  return sortEventsByDate(
    events.filter((e) => {
      const d = parseISO(e.date)
      return isAfter(d, startOfDay(now)) || isSameDay(d, now)
    }).filter((e) => isEventUpcoming(e))
  ).slice(0, limit)
}

export function getEventStats(events) {
  const today = new Date()
  const weekStart = startOfDay(today)
  const weekEnd = endOfDay(new Date(today.getTime() + 7 * 24 * 60 * 60 * 1000))
  const monthStart = startOfDay(new Date(today.getFullYear(), today.getMonth(), 1))
  const monthEnd = endOfDay(new Date(today.getFullYear(), today.getMonth() + 1, 0))

  const thisWeek = events.filter((e) => {
    const d = parseISO(e.date)
    return d >= weekStart && d <= weekEnd
  })

  const thisMonth = events.filter((e) => {
    const d = parseISO(e.date)
    return d >= monthStart && d <= monthEnd
  })

  const byCategory = events.reduce((acc, e) => {
    acc[e.category] = (acc[e.category] || 0) + 1
    return acc
  }, {})

  const byColor = events.reduce((acc, e) => {
    acc[e.color] = (acc[e.color] || 0) + 1
    return acc
  }, {})

  return {
    total: events.length,
    today: getTodayEvents(events).length,
    thisWeek: thisWeek.length,
    thisMonth: thisMonth.length,
    upcoming: events.filter((e) => isEventUpcoming(e)).length,
    completed: events.filter((e) => isEventCompleted(e)).length,
    byCategory,
    byColor,
  }
}

export function validateEvent(event) {
  const errors = {}
  if (!event.title?.trim()) errors.title = 'Title is required'
  if (!event.date) errors.date = 'Date is required'
  if (event.startTime && event.endTime) {
    const [sh, sm] = event.startTime.split(':').map(Number)
    const [eh, em] = event.endTime.split(':').map(Number)
    if (eh * 60 + em <= sh * 60 + sm) {
      errors.endTime = 'End time must be after start time'
    }
  }
  return errors
}

export function createEmptyEvent(date = new Date()) {
  return {
    title: '',
    description: '',
    date: date.toISOString().split('T')[0],
    startTime: '09:00',
    endTime: '10:00',
    color: '#8B5CF6',
    category: 'personal',
    completed: false,
  }
}
