import { useMemo } from 'react'
import { motion } from 'framer-motion'
import { format, parseISO } from 'date-fns'
import {
  HiOutlineCalendar,
  HiOutlineClock,
  HiOutlineFire,
  HiOutlineCheckCircle,
  HiOutlinePlus,
  HiOutlineLightningBolt,
  HiOutlineChartBar,
} from 'react-icons/hi'
import { useCalendar } from '../../context/CalendarContext'
import { useCalculator } from '../../context/CalculatorContext'
import { getTodayEvents, getUpcomingEvents, getEventStats } from '../../utils/eventHelpers'
import { formatTime } from '../../utils/dateHelpers'
import { EVENT_CATEGORIES } from '../../constants'
import layout from '../../styles/layout.module.scss'
import styles from './Dashboard.module.scss'

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.07 } },
}
const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 300, damping: 24 } },
}

export default function Dashboard() {
  const { events, openCreateModal, openEditModal } = useCalendar()
  const { history: calcHistory } = useCalculator()

  const stats = useMemo(() => getEventStats(events), [events])
  const todayEvents = useMemo(() => getTodayEvents(events), [events])
  const upcoming = useMemo(() => getUpcomingEvents(events, 6), [events])

  const statCards = [
    {
      label: 'Today',
      value: stats.today,
      icon: HiOutlineClock,
      color: '#8B5CF6',
      bg: 'rgba(139,92,246,0.12)',
    },
    {
      label: 'This Week',
      value: stats.thisWeek,
      icon: HiOutlineCalendar,
      color: '#3B82F6',
      bg: 'rgba(59,130,246,0.12)',
    },
    {
      label: 'This Month',
      value: stats.thisMonth,
      icon: HiOutlineChartBar,
      color: '#06B6D4',
      bg: 'rgba(6,182,212,0.12)',
    },
    {
      label: 'Upcoming',
      value: stats.upcoming,
      icon: HiOutlineFire,
      color: '#F59E0B',
      bg: 'rgba(245,158,11,0.12)',
    },
    {
      label: 'Completed',
      value: stats.completed,
      icon: HiOutlineCheckCircle,
      color: '#10B981',
      bg: 'rgba(16,185,129,0.12)',
    },
    {
      label: 'Total Events',
      value: stats.total,
      icon: HiOutlineLightningBolt,
      color: '#F43F5E',
      bg: 'rgba(244,63,94,0.12)',
    },
  ]

  const categoryData = Object.entries(stats.byCategory || {})
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5)

  return (
    <div className={styles.dashboard}>
      <div className={styles.hero}>
        <div>
          <h1 className={layout.pageTitle}>Good {getGreeting()}, let&apos;s plan! 🚀</h1>
          <p className={layout.pageSubtitle}>
            {format(new Date(), 'EEEE, MMMM d, yyyy')} · {stats.today} event
            {stats.today !== 1 ? 's' : ''} today
          </p>
        </div>
        <motion.button
          className={`${layout.btnPrimary} ${styles.quickAdd}`}
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.97 }}
          onClick={() => openCreateModal()}
        >
          <HiOutlinePlus /> Quick Add Event
        </motion.button>
      </div>

      {/* Stats grid */}
      <motion.div
        className={styles.statsGrid}
        variants={container}
        initial="hidden"
        animate="show"
      >
        {statCards.map((s) => {
          const Icon = s.icon
          return (
            <motion.div key={s.label} className={`${layout.card} ${styles.statCard}`} variants={item}>
              <div className={styles.statIcon} style={{ background: s.bg }}>
                <Icon style={{ color: s.color }} />
              </div>
              <div>
                <div className={styles.statValue}>{s.value}</div>
                <div className={styles.statLabel}>{s.label}</div>
              </div>
            </motion.div>
          )
        })}
      </motion.div>

      <div className={styles.columns}>
        {/* Today's Events */}
        <motion.div
          className={`${layout.card} ${styles.section}`}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>
              <HiOutlineClock /> Today&apos;s Events
            </h2>
            <span className={styles.badge}>{todayEvents.length}</span>
          </div>
          {todayEvents.length === 0 ? (
            <div className={layout.emptyState}>
              <span className={layout.emptyIcon}>📅</span>
              <p className={layout.emptyTitle}>No events today</p>
              <p className={layout.emptyText}>Your day is free! Add something.</p>
              <button
                className={`${layout.btnPrimary} ${styles.addBtn}`}
                onClick={() => openCreateModal()}
              >
                <HiOutlinePlus /> Add Event
              </button>
            </div>
          ) : (
            <div className={styles.eventList}>
              {todayEvents.map((ev, i) => (
                <motion.div
                  key={ev.id}
                  className={styles.eventItem}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  onClick={() => openEditModal(ev)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => e.key === 'Enter' && openEditModal(ev)}
                >
                  <div className={styles.eventDot} style={{ background: ev.color }} />
                  <div className={styles.eventInfo}>
                    <span className={styles.eventTitle}>{ev.title}</span>
                    {ev.startTime && (
                      <span className={styles.eventTime}>
                        {formatTime(ev.startTime)}
                        {ev.endTime ? ` – ${formatTime(ev.endTime)}` : ''}
                      </span>
                    )}
                  </div>
                  <span className={styles.eventCat}>
                    {EVENT_CATEGORIES.find((c) => c.id === ev.category)?.icon}
                  </span>
                </motion.div>
              ))}
            </div>
          )}
        </motion.div>

        {/* Upcoming Events */}
        <motion.div
          className={`${layout.card} ${styles.section}`}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>
              <HiOutlineFire /> Upcoming
            </h2>
            <span className={styles.badge}>{upcoming.length}</span>
          </div>
          {upcoming.length === 0 ? (
            <div className={layout.emptyState}>
              <span className={layout.emptyIcon}>🔮</span>
              <p className={layout.emptyTitle}>Nothing upcoming</p>
              <p className={layout.emptyText}>Plan your next event!</p>
            </div>
          ) : (
            <div className={styles.eventList}>
              {upcoming.map((ev, i) => (
                <motion.div
                  key={ev.id}
                  className={styles.eventItem}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  onClick={() => openEditModal(ev)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => e.key === 'Enter' && openEditModal(ev)}
                >
                  <div className={styles.eventDot} style={{ background: ev.color }} />
                  <div className={styles.eventInfo}>
                    <span className={styles.eventTitle}>{ev.title}</span>
                    <span className={styles.eventTime}>
                      {format(parseISO(ev.date), 'MMM d')}
                      {ev.startTime ? ` · ${formatTime(ev.startTime)}` : ''}
                    </span>
                  </div>
                  <span className={styles.eventCat}>
                    {EVENT_CATEGORIES.find((c) => c.id === ev.category)?.icon}
                  </span>
                </motion.div>
              ))}
            </div>
          )}
        </motion.div>

        {/* Category breakdown */}
        <motion.div
          className={`${layout.card} ${styles.section}`}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
        >
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>
              <HiOutlineChartBar /> By Category
            </h2>
          </div>
          {categoryData.length === 0 ? (
            <div className={layout.emptyState}>
              <span className={layout.emptyIcon}>📊</span>
              <p className={layout.emptyTitle}>No data yet</p>
            </div>
          ) : (
            <div className={styles.catList}>
              {categoryData.map(([catId, count]) => {
                const cat = EVENT_CATEGORIES.find((c) => c.id === catId) || {
                  label: catId,
                  icon: '📌',
                }
                const pct = stats.total ? Math.round((count / stats.total) * 100) : 0
                return (
                  <div key={catId} className={styles.catItem}>
                    <span className={styles.catIcon}>{cat.icon}</span>
                    <div className={styles.catInfo}>
                      <div className={styles.catRow}>
                        <span className={styles.catLabel}>{cat.label}</span>
                        <span className={styles.catCount}>
                          {count} ({pct}%)
                        </span>
                      </div>
                      <div className={styles.catBar}>
                        <motion.div
                          className={styles.catBarFill}
                          initial={{ width: 0 }}
                          animate={{ width: `${pct}%` }}
                          transition={{ duration: 0.8, ease: 'easeOut', delay: 0.4 }}
                        />
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </motion.div>

        {/* Calc History */}
        <motion.div
          className={`${layout.card} ${styles.section}`}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>🧮 Calc History</h2>
            <span className={styles.badge}>{calcHistory.length}</span>
          </div>
          {calcHistory.length === 0 ? (
            <div className={layout.emptyState}>
              <span className={layout.emptyIcon}>🧮</span>
              <p className={layout.emptyTitle}>No calculations yet</p>
            </div>
          ) : (
            <div className={styles.calcList}>
              {calcHistory.slice(0, 6).map((h) => (
                <div key={h.id} className={styles.calcItem}>
                  <span className={styles.calcExpr}>{h.expression}</span>
                  <span className={styles.calcResult}>= {h.result}</span>
                </div>
              ))}
            </div>
          )}
        </motion.div>
      </div>

      {/* FAB */}
      <motion.button
        className={layout.fab}
        onClick={() => openCreateModal()}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        aria-label="Add event"
        title="Add event"
      >
        <HiOutlinePlus />
      </motion.button>
    </div>
  )
}

function getGreeting() {
  const h = new Date().getHours()
  if (h < 12) return 'morning'
  if (h < 17) return 'afternoon'
  return 'evening'
}
