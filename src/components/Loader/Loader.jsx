import { motion } from 'framer-motion'
import styles from './Loader.module.scss'

export default function Loader({ text = 'Loading...' }) {
  return (
    <div className={styles.wrapper} role="status" aria-label={text}>
      <motion.div
        className={styles.spinner}
        animate={{ rotate: 360 }}
        transition={{ duration: 0.8, repeat: Infinity, ease: 'linear' }}
      />
      <span className={styles.text}>{text}</span>
    </div>
  )
}
