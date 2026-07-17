import { useState, useEffect } from 'react'

/**
 * Debounce a rapidly-changing value.
 *
 * @param value - The value to debounce
 * @param delay - Delay in milliseconds (default 300ms)
 * @returns The debounced value
 *
 * @example
 * ```tsx
 * const [search, setSearch] = useState('')
 * const debouncedSearch = useDebounce(search, 300)
 *
 * // Only fires API call when user stops typing for 300ms
 * useQuery({
 *   queryKey: ['search', debouncedSearch],
 *   queryFn: () => searchVenues(debouncedSearch),
 *   enabled: debouncedSearch.length > 0,
 * })
 * ```
 */
export function useDebounce<T>(value: T, delay = 300): T {
  const [debouncedValue, setDebouncedValue] = useState(value)

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedValue(value), delay)
    return () => clearTimeout(timer)
  }, [value, delay])

  return debouncedValue
}
