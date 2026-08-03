import { AnimatePresence, motion } from 'framer-motion'
import { HiOutlineCheckCircle, HiOutlineInformationCircle, HiOutlineExclamation, HiOutlineXCircle } from 'react-icons/hi'
import { useCalendar } from '../../context/CalendarContext'
import styles from './Notifications.module.scss'

const ICONS = {
  success: HiOutlineCheckCircle,
  info: HiOutlineInformationCircle,
  warning: HiOutlineExclamation,
  error: HiOutlineXCircle,
}

export default function Notifications() {
  const { notifications } = useCalendar()

  return (
    <div className={styles.container} aria-live="polite" aria-label="Notifications">
      <AnimatePresence>
        {notifications.map((n) => {
          const Icon = ICONS[n.type] || ICONS.info
          return (
            <motion.div
              key={n.id}
              className={`${styles.toast} ${styles[n.type] || styles.info}`}
              initial={{ opacity: 0, x: 60, scale: 0.9 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 60, scale: 0.9 }}
              transition={{ type: 'spring', damping: 20 }}
            >
              <Icon className={styles.icon} aria-hidden="true" />
              <span>{n.message}</span>
            </motion.div>
          )
        })}
      </AnimatePresence>
    </div>
  )
}
