import { useState, useEffect } from 'react'
import { HiOutlineMenu, HiOutlineBell } from 'react-icons/hi'
import { format } from 'date-fns'
import SearchBar from '../Search/Search'
import ThemeSwitcher from '../ThemeSwitcher/ThemeSwitcher'
import { useCalendar } from '../../context/CalendarContext'
import styles from './Navbar.module.scss'

export default function Navbar({ collapsed, onMenuClick }) {
  const { searchQuery, setSearchQuery, notifications } = useCalendar()
  const [now, setNow] = useState(new Date())

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 60000)
    return () => clearInterval(timer)
  }, [])

  return (
    <header
      className={`${styles.header} ${collapsed ? styles.collapsed : ''}`}
      role="banner"
    >
      <button
        type="button"
        className={styles.menuBtn}
        onClick={onMenuClick}
        aria-label="Open menu"
      >
        <HiOutlineMenu />
      </button>

      <div className={styles.dateDisplay}>
        <span className={styles.dateDay}>{format(now, 'EEEE')}</span>
        <span className={styles.dateFull}>{format(now, 'MMMM d, yyyy')}</span>
      </div>

      <div className={styles.searchWrapper}>
        <SearchBar value={searchQuery} onChange={setSearchQuery} />
      </div>

      <div className={styles.actions}>
        <button
          type="button"
          className={styles.notifBtn}
          aria-label={`Notifications${notifications.length ? ` (${notifications.length})` : ''}`}
        >
          <HiOutlineBell />
          {notifications.length > 0 && <span className={styles.notifBadge} />}
        </button>

        <ThemeSwitcher compact />

        <div className={styles.avatar} role="img" aria-label="User avatar">
          CF
        </div>
      </div>
    </header>
  )
}
