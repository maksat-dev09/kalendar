import { useMemo } from 'react'
import { motion } from 'framer-motion'
import { getEventsForDate, isToday, format, formatTime } from '../../../utils/dateHelpers'
import EventCard from '../../EventCard/EventCard'
import styles from './DayView.module.scss'

const HOURS = Array.from({ length: 24 }, (_, i) => i)

export default function DayView({ currentDate, events, onEventClick, setDraggedEvent }) {
  const dayEvents = useMemo(() => getEventsForDate(events, currentDate), [events, currentDate])
  const isCurrentDay = isToday(currentDate)

  const now = new Date()
  const nowMinutes = now.getHours() * 60 + now.getMinutes()
  const indicatorTop = (nowMinutes / 1440) * 100

  return (
    <div className={styles.wrapper}>
      <div className={styles.header}>
        <div className={styles.dayInfo}>
          <span className={`${styles.dayNum} ${isCurrentDay ? styles.today : ''}`}>
            {format(currentDate, 'd')}
          </span>
          <div>
            <div className={styles.dayName}>{format(currentDate, 'EEEE')}</div>
            <div className={styles.monthYear}>{format(currentDate, 'MMMM yyyy')}</div>
          </div>
        </div>
        <div className={styles.eventCount}>
          {dayEvents.length} event{dayEvents.length !== 1 ? 's' : ''}
        </div>
      </div>

      <div className={styles.grid}>
        <div className={styles.timeCol}>
          {HOURS.map((h) => (
            <div key={h} className={styles.timeCell}>
              <span className={styles.timeLabel}>
                {h === 0 ? '' : `${h % 12 || 12}:00 ${h < 12 ? 'AM' : 'PM'}`}
              </span>
            </div>
          ))}
        </div>

        <div className={styles.eventsCol}>
          {HOURS.map((h) => (
            <div key={h} className={styles.hourRow} />
          ))}

          {isCurrentDay && (
            <motion.div
              className={styles.timeIndicator}
              style={{ top: `${indicatorTop}%` }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              <div className={styles.dot} />
              <div className={styles.line} />
              <span className={styles.timeNow}>
                {format(now, 'h:mm a')}
              </span>
            </motion.div>
          )}

          {dayEvents.length === 0 && (
            <div className={styles.empty}>
              <span>📅</span>
              <p>No events scheduled</p>
            </div>
          )}

          {dayEvents.map((ev) => (
            <div key={ev.id} className={styles.eventWrapper}>
              <EventCard
                event={ev}
                onClick={onEventClick}
                draggable
                onDragStart={setDraggedEvent}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
