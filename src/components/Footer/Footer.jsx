import { Link } from 'react-router-dom'
import styles from './Footer.module.scss'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className={styles.footer} role="contentinfo">
      <span>© {year} ChronoFlow. Built with React & Vite.</span>
      <nav className={styles.links} aria-label="Footer navigation">
        <Link to="/about" className={styles.link}>About</Link>
        <Link to="/settings" className={styles.link}>Settings</Link>
      </nav>
    </footer>
  )
}
