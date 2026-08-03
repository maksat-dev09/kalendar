import { useState, useEffect } from 'react'
import Modal from '../Modal/Modal'
import { useCalendar } from '../../context/CalendarContext'
import { createEmptyEvent } from '../../utils/eventHelpers'
import { EVENT_COLORS, EVENT_CATEGORIES } from '../../constants'
import layoutStyles from '../../styles/layout.module.scss'
import styles from './EventModal.module.scss'

export default function EventModal() {
  const {
    modalOpen,
    closeModal,
    editingEvent,
    selectedDate,
    addEvent,
    updateEvent,
    deleteEvent,
  } = useCalendar()

  const [form, setForm] = useState(createEmptyEvent())
  const [errors, setErrors] = useState({})

  useEffect(() => {
    if (editingEvent) {
      setForm({ ...editingEvent })
    } else if (selectedDate) {
      setForm(createEmptyEvent(selectedDate))
    } else {
      setForm(createEmptyEvent())
    }
    setErrors({})
  }, [editingEvent, selectedDate, modalOpen])

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }))
    setErrors((prev) => ({ ...prev, [field]: undefined }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const result = editingEvent
      ? updateEvent(editingEvent.id, form)
      : addEvent(form)

    if (result.success) closeModal()
    else setErrors(result.errors)
  }

  const handleDelete = () => {
    if (editingEvent && window.confirm('Delete this event?')) {
      deleteEvent(editingEvent.id)
      closeModal()
    }
  }

  const footer = (
    <div className={styles.actions}>
      {editingEvent && (
        <button type="button" className={styles.deleteBtn} onClick={handleDelete}>
          Delete
        </button>
      )}
      <button type="button" className={layoutStyles.btnSecondary} onClick={closeModal}>
        Cancel
      </button>
      <button type="submit" form="event-form" className={layoutStyles.btnPrimary}>
        {editingEvent ? 'Save Changes' : 'Create Event'}
      </button>
    </div>
  )

  return (
    <Modal
      isOpen={modalOpen}
      onClose={closeModal}
      title={editingEvent ? 'Edit Event' : 'New Event'}
      footer={footer}
    >
      <form id="event-form" className={styles.form} onSubmit={handleSubmit}>
        <div className={styles.field}>
          <label className={styles.label} htmlFor="event-title">Title</label>
          <input
            id="event-title"
            className={styles.input}
            value={form.title}
            onChange={(e) => handleChange('title', e.target.value)}
            placeholder="Event title"
            autoFocus
          />
          {errors.title && <span className={styles.error}>{errors.title}</span>}
        </div>

        <div className={styles.field}>
          <label className={styles.label} htmlFor="event-desc">Description</label>
          <textarea
            id="event-desc"
            className={styles.textarea}
            value={form.description}
            onChange={(e) => handleChange('description', e.target.value)}
            placeholder="Add details..."
          />
        </div>

        <div className={styles.field}>
          <label className={styles.label} htmlFor="event-date">Date</label>
          <input
            id="event-date"
            type="date"
            className={styles.input}
            value={form.date}
            onChange={(e) => handleChange('date', e.target.value)}
          />
          {errors.date && <span className={styles.error}>{errors.date}</span>}
        </div>

        <div className={styles.row}>
          <div className={styles.field}>
            <label className={styles.label} htmlFor="event-start">Start Time</label>
            <input
              id="event-start"
              type="time"
              className={styles.input}
              value={form.startTime}
              onChange={(e) => handleChange('startTime', e.target.value)}
            />
          </div>
          <div className={styles.field}>
            <label className={styles.label} htmlFor="event-end">End Time</label>
            <input
              id="event-end"
              type="time"
              className={styles.input}
              value={form.endTime}
              onChange={(e) => handleChange('endTime', e.target.value)}
            />
            {errors.endTime && <span className={styles.error}>{errors.endTime}</span>}
          </div>
        </div>

        <div className={styles.field}>
          <span className={styles.label}>Color</span>
          <div className={styles.colors} role="radiogroup" aria-label="Event color">
            {EVENT_COLORS.map((c) => (
              <button
                key={c.id}
                type="button"
                className={`${styles.colorBtn} ${form.color === c.value ? styles.colorActive : ''}`}
                style={{ backgroundColor: c.value }}
                onClick={() => handleChange('color', c.value)}
                aria-label={c.label}
                aria-checked={form.color === c.value}
                role="radio"
              />
            ))}
          </div>
        </div>

        <div className={styles.field}>
          <span className={styles.label}>Category</span>
          <div className={styles.categories} role="radiogroup" aria-label="Event category">
            {EVENT_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                className={`${styles.categoryBtn} ${form.category === cat.id ? styles.categoryActive : ''}`}
                onClick={() => handleChange('category', cat.id)}
                role="radio"
                aria-checked={form.category === cat.id}
              >
                {cat.icon} {cat.label}
              </button>
            ))}
          </div>
        </div>
      </form>
    </Modal>
  )
}
