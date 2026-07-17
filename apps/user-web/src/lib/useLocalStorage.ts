import { useState, useCallback, useEffect } from 'react'

/**
 * Persist state to localStorage with automatic JSON serialization.
 * Falls back to the initial value if localStorage is unavailable or the stored value is invalid.
 *
 * @param key - The localStorage key
 * @param initialValue - Default value if nothing is stored
 *
 * @example
 * ```tsx
 * const [theme, setTheme] = useLocalStorage('theme', 'system')
 * const [recentSearches, setRecentSearches] = useLocalStorage<string[]>('recent-searches', [])
 * ```
 */
export function useLocalStorage<T>(key: string, initialValue: T): [T, (value: T | ((prev: T) => T)) => void] {
  const [storedValue, setStoredValue] = useState<T>(() => {
    try {
      const item = window.localStorage.getItem(key)
      return item !== null ? (JSON.parse(item) as T) : initialValue
    } catch {
      return initialValue
    }
  })

  const setValue = useCallback(
    (value: T | ((prev: T) => T)) => {
      setStoredValue((prev) => {
        const nextValue = value instanceof Function ? value(prev) : value
        try {
          window.localStorage.setItem(key, JSON.stringify(nextValue))
        } catch {
          console.warn(`[useLocalStorage] Failed to write key "${key}"`)
        }
        return nextValue
      })
    },
    [key]
  )

  // Sync across tabs
  useEffect(() => {
    function handleStorage(e: StorageEvent) {
      if (e.key === key && e.newValue !== null) {
        try {
          setStoredValue(JSON.parse(e.newValue) as T)
        } catch { /* ignore parse errors from other tabs */ }
      }
    }
    window.addEventListener('storage', handleStorage)
    return () => window.removeEventListener('storage', handleStorage)
  }, [key])

  return [storedValue, setValue]
}
