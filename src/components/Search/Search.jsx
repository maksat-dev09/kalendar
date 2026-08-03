import { HiOutlineSearch, HiOutlineX } from 'react-icons/hi'
import styles from './Search.module.scss'

export default function SearchBar({ value, onChange, placeholder = 'Search events...', showKbd = true }) {
  return (
    <div className={styles.search} role="search">
      <HiOutlineSearch className={styles.icon} aria-hidden="true" />
      <input
        type="search"
        className={styles.input}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        aria-label="Search events"
      />
      {value ? (
        <button
          type="button"
          className={styles.clearBtn}
          onClick={() => onChange('')}
          aria-label="Clear search"
        >
          <HiOutlineX />
        </button>
      ) : (
        showKbd && <kbd className={styles.kbd}>Ctrl+K</kbd>
      )}
    </div>
  )
}
