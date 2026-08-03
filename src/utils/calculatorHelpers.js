export function evaluateExpression(expression) {
  const sanitized = expression.replace(/[^0-9+\-*/().%\s]/g, '')
  if (!sanitized.trim()) return { result: null, error: 'Empty expression' }

  try {
    const processed = sanitized.replace(/(\d+\.?\d*)\s*%/g, '($1/100)')
    // eslint-disable-next-line no-new-func
    const result = Function(`"use strict"; return (${processed})`)()
    if (!Number.isFinite(result)) return { result: null, error: 'Invalid result' }
    const rounded = Math.round(result * 1e10) / 1e10
    return { result: rounded, error: null }
  } catch {
    return { result: null, error: 'Invalid expression' }
  }
}

export function formatDisplay(value) {
  if (value === null || value === undefined || value === '') return '0'
  const str = String(value)
  if (str.length > 12) {
    return Number(value).toExponential(4)
  }
  return str
}

export function createHistoryEntry(expression, result) {
  return {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    expression,
    result,
    timestamp: new Date().toISOString(),
  }
}
