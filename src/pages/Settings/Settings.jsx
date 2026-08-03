import { motion } from 'framer-motion'
import {
  HiOutlineColorSwatch,
  HiOutlineAdjustments,
  HiOutlineGlobe,
  HiOutlineCalendar,
  HiOutlineSparkles,
} from 'react-icons/hi'
import { useTheme } from '../../context/ThemeContext'
import { VIEWS, LANGUAGES, ACCENT_COLORS, FONT_SIZES } from '../../constants'
import layout from '../../styles/layout.module.scss'
import styles from './Settings.module.scss'

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.06 } },
}
const item = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0 },
}

export default function SettingsPage() {
  const { settings, updateSettings, accentColors, fontSizes } = useTheme()

  return (
    <div>
      <h1 className={layout.pageTitle}>Settings</h1>
      <p className={layout.pageSubtitle}>Customize your experience</p>

      <motion.div
        className={styles.sections}
        variants={container}
        initial="hidden"
        animate="show"
      >
        {/* Appearance */}
        <motion.section className={`${layout.card} ${styles.section}`} variants={item}>
          <div className={styles.sectionHeader}>
            <HiOutlineColorSwatch className={styles.sectionIcon} />
            <div>
              <h2 className={styles.sectionTitle}>Appearance</h2>
              <p className={styles.sectionDesc}>Theme and visual preferences</p>
            </div>
          </div>

          <div className={styles.field}>
            <label className={styles.label}>Theme</label>
            <div className={styles.themeToggle}>
              {['light', 'dark'].map((t) => (
                <button
                  key={t}
                  className={`${styles.themeBtn} ${settings.theme === t ? styles.themeBtnActive : ''}`}
                  onClick={() => updateSettings({ theme: t })}
                >
                  {t === 'light' ? '☀️' : '🌙'} {t.charAt(0).toUpperCase() + t.slice(1)}
                </button>
              ))}
            </div>
          </div>

          <div className={styles.field}>
            <label className={styles.label}>Accent Color</label>
            <div className={styles.accentGrid}>
              {accentColors.map((c) => (
                <button
                  key={c.id}
                  className={`${styles.accentBtn} ${settings.accentColor === c.value ? styles.accentActive : ''}`}
                  style={{ background: c.value }}
                  onClick={() => updateSettings({ accentColor: c.value })}
                  aria-label={c.id}
                  title={c.id}
                />
              ))}
            </div>
          </div>

          <div className={styles.field}>
            <label className={styles.label}>Font Size</label>
            <div className={styles.fontGroup}>
              {Object.values(fontSizes).map((f) => (
                <button
                  key={f.id}
                  className={`${styles.fontBtn} ${settings.fontSize === f.id ? styles.fontBtnActive : ''}`}
                  onClick={() => updateSettings({ fontSize: f.id })}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>
        </motion.section>

        {/* Calendar */}
        <motion.section className={`${layout.card} ${styles.section}`} variants={item}>
          <div className={styles.sectionHeader}>
            <HiOutlineCalendar className={styles.sectionIcon} />
            <div>
              <h2 className={styles.sectionTitle}>Calendar</h2>
              <p className={styles.sectionDesc}>Default view and display options</p>
            </div>
          </div>

          <div className={styles.field}>
            <label className={styles.label}>Default View</label>
            <div className={styles.fontGroup}>
              {Object.values(VIEWS).map((v) => (
                <button
                  key={v}
                  className={`${styles.fontBtn} ${settings.defaultView === v ? styles.fontBtnActive : ''}`}
                  onClick={() => updateSettings({ defaultView: v })}
                >
                  {v.charAt(0).toUpperCase() + v.slice(1)}
                </button>
              ))}
            </div>
          </div>

          <div className={styles.field}>
            <label className={styles.toggleLabel}>
              <span>
                <strong>Show Weekends</strong>
                <span className={styles.labelHint}>Display Saturday and Sunday</span>
              </span>
              <input
                type="checkbox"
                className={styles.toggle}
                checked={settings.showWeekends ?? true}
                onChange={(e) => updateSettings({ showWeekends: e.target.checked })}
              />
            </label>
          </div>

          <div className={styles.field}>
            <label className={styles.label}>Week Starts On</label>
            <div className={styles.fontGroup}>
              {['Sunday', 'Monday'].map((d, i) => (
                <button
                  key={d}
                  className={`${styles.fontBtn} ${(settings.weekStartsOn ?? 0) === i ? styles.fontBtnActive : ''}`}
                  onClick={() => updateSettings({ weekStartsOn: i })}
                >
                  {d}
                </button>
              ))}
            </div>
          </div>
        </motion.section>

        {/* Language */}
        <motion.section className={`${layout.card} ${styles.section}`} variants={item}>
          <div className={styles.sectionHeader}>
            <HiOutlineGlobe className={styles.sectionIcon} />
            <div>
              <h2 className={styles.sectionTitle}>Language</h2>
              <p className={styles.sectionDesc}>Interface language (UI ready)</p>
            </div>
          </div>

          <div className={styles.field}>
            <label className={styles.label}>Language</label>
            <div className={styles.langGrid}>
              {LANGUAGES.map((l) => (
                <button
                  key={l.id}
                  className={`${styles.fontBtn} ${settings.language === l.id ? styles.fontBtnActive : ''}`}
                  onClick={() => updateSettings({ language: l.id })}
                >
                  {l.label}
                </button>
              ))}
            </div>
          </div>
        </motion.section>
      </motion.div>
    </div>
  )
}
