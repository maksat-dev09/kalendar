import { motion } from 'framer-motion'
import { formatTime } from '../../utils/dateHelpers'
import styles from './EventCard.module.scss'

export default function EventCard({
  event,
  onClick,
  compact = false,
  highlighted = false,
  draggable = false,
  onDragStart,
  onDragEnd,
}) {
  return (
    <motion.div
      className={`${styles.event} ${compact ? styles.compact : ''} ${highlighted ? styles.highlighted : ''}`}
      style={{ backgroundColor: event.color }}
      onClick={(e) => {
        e.stopPropagation()
        onClick?.(event)
      }}
      draggable={draggable}
      onDragStart={(e) => {
        e.dataTransfer.setData('eventId', event.id)
        onDragStart?.(event)
      }}
      onDragEnd={onDragEnd}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      role="button"
      tabIndex={0}
      aria-label={`Event: ${event.title}`}
      onKeyDown={(e) => e.key === 'Enter' && onClick?.(event)}
    >
      {!compact && event.startTime && (
        <span className={styles.time}>{formatTime(event.startTime)}</span>
      )}
      <span className={styles.title}>{event.title}</span>
    </motion.div>
  )
}
