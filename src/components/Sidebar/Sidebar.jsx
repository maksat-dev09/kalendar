import { NavLink, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  HiOutlineViewGrid,
  HiOutlineCalendar,
  HiOutlineCalculator,
  HiOutlineCog,
  HiOutlineInformationCircle,
  HiOutlineChevronLeft,
  HiOutlineChevronRight,
} from 'react-icons/hi'
import ThemeSwitcher from '../ThemeSwitcher/ThemeSwitcher'
import { NAV_ITEMS } from '../../constants'
import styles from './Sidebar.module.scss'

const ICONS = {
  dashboard: HiOutlineViewGrid,
  calendar: HiOutlineCalendar,
  calculator: HiOutlineCalculator,
  settings: HiOutlineCog,
  about: HiOutlineInformationCircle,
}

export default function Sidebar({ collapsed, onToggle, mobileOpen, onMobileClose }) {
  const location = useLocation()

  return (
    <>
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className={styles.overlay}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onMobileClose}
          />
        )}
      </AnimatePresence>

      <motion.aside
        className={`${styles.sidebar} ${collapsed ? styles.collapsed : ''} ${mobileOpen ? styles.open : ''}`}
        animate={{ width: collapsed ? 72 : 260 }}
        transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
        aria-label="Main navigation"
      >
        <div className={styles.logo}>
          <div className={styles.logoIcon}>
            <HiOutlineCalendar />
          </div>
          {!collapsed && <span className={styles.logoText}>ChronoFlow</span>}
        </div>

        <nav className={styles.nav} role="navigation">
          {NAV_ITEMS.map((item) => {
            const Icon = ICONS[item.icon]
            const isActive = location.pathname === item.path

            return (
              <NavLink
                key={item.path}
                to={item.path}
                className={`${styles.navItem} ${isActive ? styles.active : ''}`}
                onClick={onMobileClose}
                aria-current={isActive ? 'page' : undefined}
              >
                <span className={styles.navIcon}>
                  <Icon aria-hidden="true" />
                </span>
                {!collapsed && <span>{item.label}</span>}
              </NavLink>
            )
          })}
        </nav>

        <div className={styles.footer}>
          <ThemeSwitcher collapsed={collapsed} />
          <button
            type="button"
            className={styles.collapseBtn}
            onClick={onToggle}
            aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          >
            {collapsed ? <HiOutlineChevronRight /> : <HiOutlineChevronLeft />}
          </button>
        </div>
      </motion.aside>
    </>
  )
}
