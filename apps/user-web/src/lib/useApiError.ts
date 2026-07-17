import { useCallback } from 'react'
import { ApiError } from '@bookmyown/api-client'

/**
 * Structured error info extracted from any error.
 */
export interface ApiErrorInfo {
  /** Human-readable message */
  message: string
  /** HTTP status code (if available) */
  status: number | null
  /** Whether the error is a network failure */
  isNetworkError: boolean
  /** Whether it's a 401/403 auth error */
  isAuthError: boolean
  /** Whether it's a 404 */
  isNotFound: boolean
  /** Whether it's a server error (5xx) */
  isServerError: boolean
  /** Whether it's a client error (4xx) */
  isClientError: boolean
}

/**
 * Extract structured error info from any error value.
 */
export function parseApiError(error: unknown): ApiErrorInfo {
  if (error instanceof ApiError) {
    return {
      message: error.message,
      status: error.status,
      isNetworkError: false,
      isAuthError: error.status === 401 || error.status === 403,
      isNotFound: error.status === 404,
      isServerError: error.status >= 500,
      isClientError: error.status >= 400 && error.status < 500,
    }
  }

  if (error instanceof TypeError && error.message === 'Failed to fetch') {
    return {
      message: 'Network error — please check your connection and try again.',
      status: null,
      isNetworkError: true,
      isAuthError: false,
      isNotFound: false,
      isServerError: false,
      isClientError: false,
    }
  }

  if (error instanceof Error) {
    return {
      message: error.message,
      status: null,
      isNetworkError: false,
      isAuthError: false,
      isNotFound: false,
      isServerError: false,
      isClientError: false,
    }
  }

  return {
    message: 'An unexpected error occurred.',
    status: null,
    isNetworkError: false,
    isAuthError: false,
    isNotFound: false,
    isServerError: false,
    isClientError: false,
  }
}

/**
 * Hook that provides a memoized error parser.
 *
 * @example
 * ```tsx
 * const { parseError } = useApiError()
 * const errorInfo = parseError(queryError)
 * if (errorInfo.isNetworkError) { ... }
 * ```
 */
export function useApiError() {
  const parseError = useCallback((error: unknown): ApiErrorInfo => {
    return parseApiError(error)
  }, [])

  return { parseError }
}
