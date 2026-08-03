import { useMemo } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { getMonthDays } from '../../../utils/dateHelpers'
import { WEEKDAYS } from '../../../constants'
import CalendarDay from '../CalendarDay/CalendarDay'
import styles from './MonthView.module.scss'

export default function MonthView({
  currentDate,
  events,
  onDayClick,
  onEventClick,
  onDrop,
  setDraggedEvent,
}) {
  const days = useMemo(() => getMonthDays(currentDate), [currentDate])

  return (
    <div className={styles.wrapper}>
      <div className={styles.weekdays}>
        {WEEKDAYS.map((d) => (
          <div key={d} className={styles.weekday}>
            {d}
          </div>
        ))}
      </div>
      <AnimatePresence mode="wait">
        <motion.div
          key={currentDate.getMonth() + '-' + currentDate.getFullYear()}
          className={styles.grid}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.22, ease: [0.4, 0, 0.2, 1] }}
        >
          {days.map((day) => (
            <CalendarDay
              key={day.toISOString()}
              day={day}
              currentDate={currentDate}
              events={events}
              onDayClick={onDayClick}
              onEventClick={onEventClick}
              onDrop={onDrop}
              setDraggedEvent={setDraggedEvent}
            />
          ))}
        </motion.div>
      </AnimatePresence>
    </div>
  )
}
