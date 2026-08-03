import { motion } from 'framer-motion'
import { format } from '../../../utils/dateHelpers'
import {
  HiOutlineChevronLeft,
  HiOutlineChevronRight,
  HiOutlinePlus,
} from 'react-icons/hi'
import { VIEWS } from '../../../constants'
import styles from './CalendarHeader.module.scss'
import layout from '../../../styles/layout.module.scss'

export default function CalendarHeader({
  currentDate,
  view,
  onPrev,
  onNext,
  onToday,
  onSetView,
  onAddEvent,
}) {
  const title = getTitle(currentDate, view)

  return (
    <div className={styles.header}>
      <div className={styles.nav}>
        <motion.button
          className={`${layout.btnIcon} ${styles.navBtn}`}
          onClick={onPrev}
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.95 }}
          aria-label="Previous"
        >
          <HiOutlineChevronLeft />
        </motion.button>

        <motion.button
          className={`${styles.todayBtn}`}
          onClick={onToday}
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.96 }}
          aria-label="Go to today"
        >
          Today
        </motion.button>

        <motion.button
          className={`${layout.btnIcon} ${styles.navBtn}`}
          onClick={onNext}
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.95 }}
          aria-label="Next"
        >
          <HiOutlineChevronRight />
        </motion.button>
      </div>

      <motion.h2
        className={styles.title}
        key={title}
        initial={{ opacity: 0, y: -6 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 6 }}
        transition={{ duration: 0.2 }}
      >
        {title}
      </motion.h2>

      <div className={styles.right}>
        <div className={styles.viewTabs} role="tablist" aria-label="Calendar view">
          {Object.values(VIEWS).map((v) => (
            <button
              key={v}
              role="tab"
              aria-selected={view === v}
              className={`${styles.viewTab} ${view === v ? styles.viewTabActive : ''}`}
              onClick={() => onSetView(v)}
            >
              {v.charAt(0).toUpperCase() + v.slice(1)}
            </button>
          ))}
        </div>

        <motion.button
          className={layout.btnPrimary}
          onClick={onAddEvent}
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.97 }}
          aria-label="Add event"
        >
          <HiOutlinePlus /> Add Event
        </motion.button>
      </div>
    </div>
  )
}

function getTitle(date, view) {
  if (view === VIEWS.MONTH) return format(date, 'MMMM yyyy')
  if (view === VIEWS.WEEK) {
    const start = new Date(date)
    start.setDate(date.getDate() - date.getDay())
    const end = new Date(start)
    end.setDate(start.getDate() + 6)
    if (start.getMonth() === end.getMonth()) {
      return `${format(start, 'MMMM d')} – ${format(end, 'd, yyyy')}`
    }
    return `${format(start, 'MMM d')} – ${format(end, 'MMM d, yyyy')}`
  }
  return format(date, 'EEEE, MMMM d, yyyy')
}
