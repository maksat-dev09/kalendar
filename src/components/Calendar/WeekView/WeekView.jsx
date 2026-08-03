import { useMemo } from 'react'
import { motion } from 'framer-motion'
import {
  getWeekDays,
  getEventsForDate,
  isToday,
  format,
  formatTime,
} from '../../../utils/dateHelpers'
import EventCard from '../../EventCard/EventCard'
import styles from './WeekView.module.scss'

const HOURS = Array.from({ length: 24 }, (_, i) => i)

export default function WeekView({
  currentDate,
  events,
  onDayClick,
  onEventClick,
  onDrop,
  setDraggedEvent,
}) {
  const days = useMemo(() => getWeekDays(currentDate), [currentDate])

  const handleDragOver = (e) => e.preventDefault()
  const handleDrop = (e, day) => {
    e.preventDefault()
    const eventId = e.dataTransfer.getData('eventId')
    if (eventId) onDrop?.(eventId, day)
  }

  return (
    <div className={styles.wrapper}>
      {/* Day headers */}
      <div className={styles.headerRow}>
        <div className={styles.timeGutter} />
        {days.map((day) => (
          <div
            key={day.toISOString()}
            className={`${styles.dayHeader} ${isToday(day) ? styles.todayHeader : ''}`}
            role="button"
            tabIndex={0}
            onClick={() => onDayClick?.(day)}
            onKeyDown={(e) => e.key === 'Enter' && onDayClick?.(day)}
          >
            <span className={styles.dayName}>{format(day, 'EEE')}</span>
            <span className={`${styles.dayNum} ${isToday(day) ? styles.todayNum : ''}`}>
              {format(day, 'd')}
            </span>
          </div>
        ))}
      </div>

      {/* Grid */}
      <div className={styles.grid}>
        {/* Time column */}
        <div className={styles.timeCol}>
          {HOURS.map((h) => (
            <div key={h} className={styles.timeCell}>
              <span className={styles.timeLabel}>
                {h === 0 ? '' : `${h % 12 || 12}${h < 12 ? 'am' : 'pm'}`}
              </span>
            </div>
          ))}
        </div>

        {/* Day columns */}
        {days.map((day) => {
          const dayEvents = getEventsForDate(events, day)
          return (
            <div
              key={day.toISOString()}
              className={`${styles.dayCol} ${isToday(day) ? styles.todayCol : ''}`}
              onDragOver={handleDragOver}
              onDrop={(e) => handleDrop(e, day)}
              onClick={() => onDayClick?.(day)}
            >
              {HOURS.map((h) => (
                <div key={h} className={styles.hourCell} />
              ))}
              {/* Current time indicator */}
              {isToday(day) && <CurrentTimeIndicator />}
              {/* Events */}
              {dayEvents.map((ev) => (
                <EventCard
                  key={ev.id}
                  event={ev}
                  compact
                  onClick={onEventClick}
                  draggable
                  onDragStart={setDraggedEvent}
                />
              ))}
            </div>
          )
        })}
      </div>
    </div>
  )
}

function CurrentTimeIndicator() {
  const now = new Date()
  const minutes = now.getHours() * 60 + now.getMinutes()
  const top = (minutes / 1440) * 100

  return (
    <motion.div
      className={styles.timeIndicator}
      style={{ top: `${top}%` }}
      initial={{ scaleX: 0 }}
      animate={{ scaleX: 1 }}
      transition={{ duration: 0.4 }}
    >
      <div className={styles.timeIndicatorDot} />
      <div className={styles.timeIndicatorLine} />
    </motion.div>
  )
}
