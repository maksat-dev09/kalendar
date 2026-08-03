import { motion, AnimatePresence } from 'framer-motion'
import { HiOutlineBackspace, HiOutlineTrash, HiOutlineClock } from 'react-icons/hi'
import { useCalculator } from '../../context/CalculatorContext'
import { format } from 'date-fns'
import styles from './Calculator.module.scss'

const BUTTONS = [
  { label: 'AC', action: 'clear', type: 'fn' },
  { label: '+/-', action: 'sign', type: 'fn' },
  { label: '%', action: 'percent', type: 'fn' },
  { label: '÷', action: 'op', value: '/', type: 'op' },
  { label: '7', action: 'digit', value: '7', type: 'num' },
  { label: '8', action: 'digit', value: '8', type: 'num' },
  { label: '9', action: 'digit', value: '9', type: 'num' },
  { label: '×', action: 'op', value: '*', type: 'op' },
  { label: '4', action: 'digit', value: '4', type: 'num' },
  { label: '5', action: 'digit', value: '5', type: 'num' },
  { label: '6', action: 'digit', value: '6', type: 'num' },
  { label: '−', action: 'op', value: '-', type: 'op' },
  { label: '1', action: 'digit', value: '1', type: 'num' },
  { label: '2', action: 'digit', value: '2', type: 'num' },
  { label: '3', action: 'digit', value: '3', type: 'num' },
  { label: '+', action: 'op', value: '+', type: 'op' },
  { label: '0', action: 'digit', value: '0', type: 'num', wide: true },
  { label: '.', action: 'decimal', type: 'num' },
  { label: '=', action: 'equals', type: 'eq' },
]

export default function Calculator({ showHistory = true }) {
  const {
    display,
    expression,
    error,
    history,
    appendDigit,
    appendDecimal,
    appendOperator,
    toggleSign,
    appendPercent,
    clear,
    backspace,
    calculate,
    useHistoryResult,
    deleteHistoryItem,
    clearHistory,
  } = useCalculator()

  const handleButton = (btn) => {
    switch (btn.action) {
      case 'digit': appendDigit(btn.value); break
      case 'decimal': appendDecimal(); break
      case 'op': appendOperator(btn.value); break
      case 'sign': toggleSign(); break
      case 'percent': appendPercent(); break
      case 'clear': clear(); break
      case 'equals': calculate(); break
    }
  }

  return (
    <div className={styles.calcLayout}>
      <div className={styles.calc}>
        {/* Display */}
        <div className={styles.display}>
          <div className={styles.expression}>{expression || '0'}</div>
          <AnimatePresence mode="wait">
            <motion.div
              key={display}
              className={`${styles.result} ${error ? styles.error : ''}`}
              initial={{ opacity: 0, y: 8, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.96 }}
              transition={{ duration: 0.14 }}
            >
              {error || display}
            </motion.div>
          </AnimatePresence>
          <button
            className={styles.backspaceBtn}
            onClick={backspace}
            aria-label="Delete last digit"
          >
            <HiOutlineBackspace />
          </button>
        </div>

        {/* Buttons */}
        <div className={styles.grid}>
          {BUTTONS.map((btn) => (
            <motion.button
              key={btn.label}
              className={`
                ${styles.btn}
                ${styles[`btn_${btn.type}`]}
                ${btn.wide ? styles.btnWide : ''}
              `}
              onClick={() => handleButton(btn)}
              whileHover={{ scale: 1.06 }}
              whileTap={{ scale: 0.92 }}
              aria-label={btn.label}
            >
              {btn.label}
            </motion.button>
          ))}
        </div>
      </div>

      {/* History panel */}
      {showHistory && (
        <div className={styles.history}>
          <div className={styles.historyHeader}>
            <span className={styles.historyTitle}>
              <HiOutlineClock /> History
            </span>
            {history.length > 0 && (
              <button
                className={styles.clearHistBtn}
                onClick={clearHistory}
                aria-label="Clear history"
              >
                <HiOutlineTrash /> Clear
              </button>
            )}
          </div>
          <div className={styles.historyList}>
            {history.length === 0 ? (
              <div className={styles.emptyHistory}>
                <span>🧮</span>
                <p>No history yet</p>
              </div>
            ) : (
              history.map((h) => (
                <motion.div
                  key={h.id}
                  className={styles.historyItem}
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 10 }}
                  layout
                >
                  <button
                    className={styles.historyMain}
                    onClick={() => useHistoryResult(h)}
                    title="Use this result"
                  >
                    <span className={styles.histExpr}>{h.expression}</span>
                    <span className={styles.histResult}>= {h.result}</span>
                    <span className={styles.histTime}>
                      {format(new Date(h.timestamp), 'h:mm a')}
                    </span>
                  </button>
                  <button
                    className={styles.histDelete}
                    onClick={() => deleteHistoryItem(h.id)}
                    aria-label="Delete history item"
                  >
                    ×
                  </button>
                </motion.div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  )
}
