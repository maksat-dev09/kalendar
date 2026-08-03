import { motion } from 'framer-motion'
import { HiSun, HiMoon } from 'react-icons/hi'
import { useTheme } from '../../context/ThemeContext'
import styles from './ThemeSwitcher.module.scss'

export default function ThemeSwitcher({ collapsed = false, compact = false }) {
  const { theme, toggleTheme } = useTheme()
  const isDark = theme === 'dark'

  return (
    <div className={`${styles.switcher} ${compact ? styles.compact : ''}`}>
      <button
        type="button"
        className={styles.toggle}
        onClick={toggleTheme}
        aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
        role="switch"
        aria-checked={isDark}
      >
        <div className={styles.icons}>
          <HiSun className={`${styles.sun} ${!isDark ? styles.activeIcon : ''}`} aria-hidden="true" />
          <HiMoon className={`${styles.moon} ${isDark ? styles.activeIcon : ''}`} aria-hidden="true" />
        </div>
        <motion.div
          className={styles.thumb}
          animate={{ x: isDark ? 28 : 0 }}
          transition={{ type: 'spring', stiffness: 500, damping: 30 }}
        >
          {isDark ? <HiMoon aria-hidden="true" /> : <HiSun aria-hidden="true" />}
        </motion.div>
      </button>
      {!collapsed && !compact && (
        <span className={styles.label}>{isDark ? 'Dark' : 'Light'} Mode</span>
      )}
    </div>
  )
}
