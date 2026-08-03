import { useState, useCallback, useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { useCalendar } from '../../context/CalendarContext'
import { VIEWS, EVENT_CATEGORIES } from '../../constants'
import CalendarHeader from '../../components/Calendar/CalendarHeader/CalendarHeader'
import MonthView from '../../components/Calendar/MonthView/MonthView'
import WeekView from '../../components/Calendar/WeekView/WeekView'
import DayView from '../../components/Calendar/DayView/DayView'
import SearchBar from '../../components/Search/Search'
import layout from '../../styles/layout.module.scss'
import styles from './Calendar.module.scss'

export default function CalendarPage() {
  const {
    events,
    filteredEvents,
    currentDate,
    view,
    setView,
    goNext,
    goPrev,
    goToToday,
    openCreateModal,
    openEditModal,
    moveEvent,
    setDraggedEvent,
    searchQuery,
    setSearchQuery,
    filters,
    updateFilter,
    clearFilters,
  } = useCalendar()

  const handleDayClick = useCallback(
    (day) => openCreateModal(day),
    [openCreateModal]
  )

  const handleDrop = useCallback(
    (eventId, day) => moveEvent(eventId, day),
    [moveEvent]
  )

  // Keyboard shortcuts
  useEffect(() => {
    const handler = (e) => {
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return
      if (e.key === 'm' || e.key === 'M') setView(VIEWS.MONTH)
      if (e.key === 'w' || e.key === 'W') setView(VIEWS.WEEK)
      if (e.key === 'd' || e.key === 'D') setView(VIEWS.DAY)
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [setView])

  const hasFilters = searchQuery || filters.category || filters.color || filters.upcoming || filters.completed

  return (
    <div className={styles.page}>
      <h1 className={layout.pageTitle}>Calendar</h1>
      <p className={layout.pageSubtitle}>Manage your schedule</p>

      <CalendarHeader
        currentDate={currentDate}
        view={view}
        onPrev={goPrev}
        onNext={goNext}
        onToday={goToToday}
        onSetView={setView}
        onAddEvent={() => openCreateModal()}
      />

      {/* Filters bar */}
      <div className={styles.filters}>
        <SearchBar value={searchQuery} onChange={setSearchQuery} showKbd={false} />
        <div className={styles.filterGroup}>
          <select
            className={styles.filterSelect}
            value={filters.category}
            onChange={(e) => updateFilter('category', e.target.value)}
            aria-label="Filter by category"
          >
            <option value="">All categories</option>
            {EVENT_CATEGORIES.map((c) => (
              <option key={c.id} value={c.id}>
                {c.icon} {c.label}
              </option>
            ))}
          </select>
          <label className={styles.filterCheck}>
            <input
              type="checkbox"
              checked={filters.upcoming}
              onChange={(e) => updateFilter('upcoming', e.target.checked)}
            />
            Upcoming
          </label>
          <label className={styles.filterCheck}>
            <input
              type="checkbox"
              checked={filters.completed}
              onChange={(e) => updateFilter('completed', e.target.checked)}
            />
            Completed
          </label>
          {hasFilters && (
            <button className={`${layout.btnGhost} ${styles.clearBtn}`} onClick={clearFilters}>
              Clear
            </button>
          )}
        </div>
      </div>

      {hasFilters && (
        <motion.div
          className={styles.filterResults}
          initial={{ opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
        >
          {filteredEvents.length === 0 ? (
            <div className={layout.emptyState}>
              <span className={layout.emptyIcon}>🔍</span>
              <p className={layout.emptyTitle}>No events found</p>
              <p className={layout.emptyText}>Try adjusting your filters.</p>
            </div>
          ) : (
            <p className={styles.resultCount}>
              {filteredEvents.length} event{filteredEvents.length !== 1 ? 's' : ''} found
            </p>
          )}
        </motion.div>
      )}

      <div className={styles.calendarBody}>
        <AnimatePresence mode="wait">
          {view === VIEWS.MONTH && (
            <motion.div
              key="month"
              className={styles.viewWrapper}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
            >
              <MonthView
                currentDate={currentDate}
                events={hasFilters ? filteredEvents : events}
                onDayClick={handleDayClick}
                onEventClick={openEditModal}
                onDrop={handleDrop}
                setDraggedEvent={setDraggedEvent}
              />
            </motion.div>
          )}
          {view === VIEWS.WEEK && (
            <motion.div
              key="week"
              className={styles.viewWrapper}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
            >
              <WeekView
                currentDate={currentDate}
                events={hasFilters ? filteredEvents : events}
                onDayClick={handleDayClick}
                onEventClick={openEditModal}
                onDrop={handleDrop}
                setDraggedEvent={setDraggedEvent}
              />
            </motion.div>
          )}
          {view === VIEWS.DAY && (
            <motion.div
              key="day"
              className={styles.viewWrapper}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
            >
              <DayView
                currentDate={currentDate}
                events={hasFilters ? filteredEvents : events}
                onEventClick={openEditModal}
                setDraggedEvent={setDraggedEvent}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* FAB */}
      <motion.button
        className={layout.fab}
        onClick={() => openCreateModal()}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        aria-label="Add event"
        title="Add event (Ctrl+N)"
      >
        +
      </motion.button>
    </div>
  )
}
