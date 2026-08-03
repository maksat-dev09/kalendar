import { motion } from 'framer-motion'
import {
  HiOutlineCalendar,
  HiOutlineCalculator,
  HiOutlineLightningBolt,
  HiOutlineColorSwatch,
  HiOutlineDatabase,
  HiOutlineDeviceMobile,
} from 'react-icons/hi'
import { KEYBOARD_SHORTCUTS } from '../../constants'
import layout from '../../styles/layout.module.scss'
import styles from './About.module.scss'

const features = [
  { icon: HiOutlineCalendar, title: 'Full Calendar', desc: 'Month, week & day views with drag & drop events' },
  { icon: HiOutlineCalculator, title: 'Smart Calculator', desc: 'Full arithmetic with persistent history' },
  { icon: HiOutlineLightningBolt, title: 'Instant Search', desc: 'Find events instantly as you type' },
  { icon: HiOutlineColorSwatch, title: 'Theming', desc: 'Light/dark mode with 6 accent color options' },
  { icon: HiOutlineDatabase, title: 'Local Storage', desc: 'All data persists across sessions automatically' },
  { icon: HiOutlineDeviceMobile, title: 'Responsive', desc: 'Works beautifully on desktop, tablet and mobile' },
]

const stack = [
  { name: 'React 19', color: '#61DAFB' },
  { name: 'Vite', color: '#646CFF' },
  { name: 'Framer Motion', color: '#FF4154' },
  { name: 'React Router', color: '#F44250' },
  { name: 'date-fns', color: '#770C56' },
  { name: 'SCSS Modules', color: '#CF649A' },
  { name: 'React Icons', color: '#E91E63' },
]

export default function AboutPage() {
  return (
    <div className={styles.page}>
      <div className={styles.hero}>
        <motion.div
          className={styles.logoMark}
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 200 }}
        >
          <HiOutlineCalendar />
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <h1 className={layout.pageTitle}>ChronoFlow</h1>
          <p className={layout.pageSubtitle}>
            A premium calendar & productivity app built with modern React
          </p>
        </motion.div>
      </div>

      {/* Features */}
      <section>
        <h2 className={styles.sectionTitle}>Features</h2>
        <div className={styles.featGrid}>
          {features.map((f, i) => {
            const Icon = f.icon
            return (
              <motion.div
                key={f.title}
                className={`${layout.card} ${styles.featCard}`}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.06 }}
                whileHover={{ y: -4 }}
              >
                <div className={styles.featIcon}>
                  <Icon />
                </div>
                <h3 className={styles.featTitle}>{f.title}</h3>
                <p className={styles.featDesc}>{f.desc}</p>
              </motion.div>
            )
          })}
        </div>
      </section>

      {/* Tech stack */}
      <section>
        <h2 className={styles.sectionTitle}>Tech Stack</h2>
        <div className={styles.stackGrid}>
          {stack.map((s, i) => (
            <motion.div
              key={s.name}
              className={styles.stackItem}
              style={{ '--stack-color': s.color }}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.05 }}
              whileHover={{ scale: 1.05 }}
            >
              <div className={styles.stackDot} />
              {s.name}
            </motion.div>
          ))}
        </div>
      </section>

      {/* Keyboard shortcuts */}
      <section>
        <h2 className={styles.sectionTitle}>Keyboard Shortcuts</h2>
        <div className={`${layout.card} ${styles.shortcuts}`}>
          {KEYBOARD_SHORTCUTS.map((s) => (
            <div key={s.keys} className={styles.shortcutRow}>
              <kbd className={styles.kbd}>{s.keys}</kbd>
              <span className={styles.shortcutAction}>{s.action}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
