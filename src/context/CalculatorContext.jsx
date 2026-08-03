import { createContext, useContext, useCallback, useState } from 'react'
import { useLocalStorage } from '../hooks/useLocalStorage'
import { STORAGE_KEYS } from '../constants'
import {
  evaluateExpression,
  formatDisplay,
  createHistoryEntry,
} from '../utils/calculatorHelpers'

const CalculatorContext = createContext(null)

export function CalculatorProvider({ children }) {
  const [history, setHistory] = useLocalStorage(STORAGE_KEYS.CALC_HISTORY, [])
  const [display, setDisplay] = useState('0')
  const [expression, setExpression] = useState('')
  const [lastResult, setLastResult] = useState(null)
  const [shouldReset, setShouldReset] = useState(false)
  const [error, setError] = useState(null)

  const appendDigit = useCallback(
    (digit) => {
      setError(null)
      if (shouldReset) {
        setDisplay(String(digit))
        setExpression(String(digit))
        setShouldReset(false)
        return
      }
      setDisplay((prev) => {
        const next = prev === '0' ? String(digit) : prev + digit
        setExpression(next)
        return next
      })
    },
    [shouldReset]
  )

  const appendDecimal = useCallback(() => {
    setError(null)
    if (shouldReset) {
      setDisplay('0.')
      setExpression('0.')
      setShouldReset(false)
      return
    }
    setDisplay((prev) => {
      if (prev.includes('.')) return prev
      const next = prev + '.'
      setExpression(next)
      return next
    })
  }, [shouldReset])

  const appendOperator = useCallback(
    (op) => {
      setError(null)
      setShouldReset(false)
      setDisplay((prev) => {
        const last = prev.slice(-1)
        const next = ['+', '-', '*', '/'].includes(last) ? prev.slice(0, -1) + op : prev + op
        setExpression(next)
        return next
      })
    },
    []
  )

  const toggleSign = useCallback(() => {
    setError(null)
    setDisplay((prev) => {
      const next = prev.startsWith('-') ? prev.slice(1) : '-' + prev
      setExpression(next)
      return next
    })
  }, [])

  const appendPercent = useCallback(() => {
    setError(null)
    setDisplay((prev) => {
      const val = parseFloat(prev) / 100
      const next = String(val)
      setExpression(next)
      return next
    })
  }, [])

  const clear = useCallback(() => {
    setDisplay('0')
    setExpression('')
    setError(null)
    setShouldReset(false)
  }, [])

  const backspace = useCallback(() => {
    setError(null)
    setDisplay((prev) => {
      if (prev.length <= 1) {
        setExpression('0')
        return '0'
      }
      const next = prev.slice(0, -1)
      setExpression(next)
      return next
    })
  }, [])

  const calculate = useCallback(() => {
    const { result, error: evalError } = evaluateExpression(expression || display)
    if (evalError) {
      setError(evalError)
      return
    }
    const formatted = formatDisplay(result)
    setDisplay(formatted)
    setLastResult(result)
    setShouldReset(true)
    setError(null)

    const entry = createHistoryEntry(expression || display, result)
    setHistory((prev) => [entry, ...prev].slice(0, 100))
  }, [expression, display, setHistory])

  const useHistoryResult = useCallback(
    (entry) => {
      setDisplay(String(entry.result))
      setExpression(String(entry.result))
      setShouldReset(false)
      setError(null)
    },
    []
  )

  const deleteHistoryItem = useCallback(
    (id) => setHistory((prev) => prev.filter((h) => h.id !== id)),
    [setHistory]
  )

  const clearHistory = useCallback(() => setHistory([]), [setHistory])

  const value = {
    display,
    expression,
    lastResult,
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
  }

  return <CalculatorContext.Provider value={value}>{children}</CalculatorContext.Provider>
}

export function useCalculator() {
  const ctx = useContext(CalculatorContext)
  if (!ctx) throw new Error('useCalculator must be used within CalculatorProvider')
  return ctx
}

export default CalculatorContext
