import { useState, useEffect } from 'react'

/**
 * Persists state to localStorage with JSON serialization.
 * Falls back to initialValue if key doesn't exist or JSON is invalid.
 */
export function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const stored = localStorage.getItem(key)
      return stored != null ? JSON.parse(stored) : initialValue
    } catch {
      return initialValue
    }
  })

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value))
    } catch { /* quota exceeded — silent fail */ }
  }, [key, value])

  return [value, setValue]
}
