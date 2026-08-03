import {
  format,
  parseISO,
  isSameDay,
  isSameMonth,
  isWeekend,
  startOfMonth,
  endOfMonth,
  startOfWeek,
  endOfWeek,
  eachDayOfInterval,
  addMonths,
  subMonths,
  addWeeks,
  subWeeks,
  addDays,
  subDays,
  isToday,
  isBefore,
  isAfter,
  startOfDay,
  endOfDay,
  differenceInMinutes,
  getHours,
  getMinutes,
} from 'date-fns'
import { HOLIDAYS } from '../constants'

export {
  format,
  parseISO,
  isSameDay,
  isSameMonth,
  isWeekend,
  startOfMonth,
  endOfMonth,
  startOfWeek,
  endOfWeek,
  eachDayOfInterval,
  addMonths,
  subMonths,
  addWeeks,
  subWeeks,
  addDays,
  subDays,
  isToday,
  isBefore,
  isAfter,
  startOfDay,
  endOfDay,
  differenceInMinutes,
  getHours,
  getMinutes,
}

export function getHoliday(date) {
  const key = format(date, 'MM-dd')
  return HOLIDAYS[key] || null
}

export function getMonthDays(date, weekStartsOn = 0) {
  const start = startOfWeek(startOfMonth(date), { weekStartsOn })
  const end = endOfWeek(endOfMonth(date), { weekStartsOn })
  return eachDayOfInterval({ start, end })
}

export function getWeekDays(date, weekStartsOn = 0) {
  const start = startOfWeek(date, { weekStartsOn })
  const end = endOfWeek(date, { weekStartsOn })
  return eachDayOfInterval({ start, end })
}

export function formatTime(time) {
  if (!time) return ''
  const [h, m] = time.split(':').map(Number)
  const period = h >= 12 ? 'PM' : 'AM'
  const hour = h % 12 || 12
  return `${hour}:${String(m).padStart(2, '0')} ${period}`
}

export function timeToMinutes(time) {
  if (!time) return 0
  const [h, m] = time.split(':').map(Number)
  return h * 60 + m
}

export function getEventDuration(startTime, endTime) {
  return timeToMinutes(endTime) - timeToMinutes(startTime)
}

export function isEventUpcoming(event) {
  const eventDate = parseISO(event.date)
  const now = new Date()
  if (isBefore(eventDate, startOfDay(now))) return false
  if (isAfter(eventDate, endOfDay(now))) return true
  if (!event.startTime) return true
  const eventMinutes = timeToMinutes(event.startTime)
  const nowMinutes = getHours(now) * 60 + getMinutes(now)
  return eventMinutes >= nowMinutes
}

export function isEventCompleted(event) {
  const eventDate = parseISO(event.date)
  const now = new Date()
  if (isBefore(eventDate, startOfDay(now))) return true
  if (!isSameDay(eventDate, now)) return false
  if (!event.endTime) return false
  const endMinutes = timeToMinutes(event.endTime)
  const nowMinutes = getHours(now) * 60 + getMinutes(now)
  return nowMinutes > endMinutes
}

export function sortEventsByDate(events) {
  return [...events].sort((a, b) => {
    const dateCompare = a.date.localeCompare(b.date)
    if (dateCompare !== 0) return dateCompare
    return timeToMinutes(a.startTime) - timeToMinutes(b.startTime)
  })
}

export function getEventsForDate(events, date) {
  return events.filter((e) => isSameDay(parseISO(e.date), date))
}

export function getEventsInRange(events, start, end) {
  return events.filter((e) => {
    const d = parseISO(e.date)
    return d >= startOfDay(start) && d <= endOfDay(end)
  })
}
