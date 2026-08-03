import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { HiOutlineHome } from 'react-icons/hi'
import layout from '../../styles/layout.module.scss'
import styles from './NotFound.module.scss'

export default function NotFound() {
  return (
    <div className={styles.wrapper}>
      <motion.div
        className={styles.content}
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ type: 'spring', stiffness: 200, damping: 20 }}
      >
        <motion.div
          className={styles.number}
          animate={{ y: [0, -12, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
        >
          404
        </motion.div>
        <h1 className={styles.title}>Page not found</h1>
        <p className={styles.desc}>
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>
        <Link to="/" className={layout.btnPrimary} style={{ marginTop: 24 }}>
          <HiOutlineHome /> Back to Dashboard
        </Link>
      </motion.div>
    </div>
  )
}
