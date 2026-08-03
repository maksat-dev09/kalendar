import { useMemo } from 'react'
import { motion } from 'framer-motion'
import { isSameMonth, isToday, isWeekend, format } from '../../../utils/dateHelpers'
import { getHoliday } from '../../../utils/dateHelpers'
import { getEventsForDate } from '../../../utils/dateHelpers'
import EventCard from '../../EventCard/EventCard'
import styles from './CalendarDay.module.scss'

const MAX_VISIBLE = 3

export default function CalendarDay({
  day,
  currentDate,
  events,
  onDayClick,
  onEventClick,
  onDrop,
  setDraggedEvent,
}) {
  const isCurrentMonth = isSameMonth(day, currentDate)
  const isCurrentDay = isToday(day)
  const isWeekendDay = isWeekend(day)
  const holiday = getHoliday(day)
  const dayEvents = useMemo(() => getEventsForDate(events, day), [events, day])
  const visible = dayEvents.slice(0, MAX_VISIBLE)
  const extra = dayEvents.length - MAX_VISIBLE

  const handleDragOver = (e) => e.preventDefault()
  const handleDrop = (e) => {
    e.preventDefault()
    const eventId = e.dataTransfer.getData('eventId')
    if (eventId) onDrop?.(eventId, day)
  }

  return (
    <motion.div
      className={`
        ${styles.day}
        ${!isCurrentMonth ? styles.otherMonth : ''}
        ${isWeekendDay ? styles.weekend : ''}
        ${holiday ? styles.holiday : ''}
        ${isCurrentDay ? styles.today : ''}
      `}
      onClick={() => onDayClick?.(day)}
      onDragOver={handleDragOver}
      onDrop={handleDrop}
      whileHover={{ scale: 1.005 }}
      role="button"
      tabIndex={0}
      aria-label={`${format(day, 'MMMM d, yyyy')}${isCurrentDay ? ', today' : ''}${holiday ? `, ${holiday}` : ''}`}
      onKeyDown={(e) => e.key === 'Enter' && onDayClick?.(day)}
    >
      <div className={styles.dayHeader}>
        <span className={styles.dayNumber}>{format(day, 'd')}</span>
        {holiday && (
          <span className={styles.holidayLabel} title={holiday}>
            {holiday}
          </span>
        )}
      </div>
      <div className={styles.events}>
        {visible.map((ev) => (
          <EventCard
            key={ev.id}
            event={ev}
            compact
            onClick={onEventClick}
            draggable
            onDragStart={setDraggedEvent}
          />
        ))}
        {extra > 0 && (
          <span className={styles.moreEvents}>+{extra} more</span>
        )}
      </div>
    </motion.div>
  )
}
