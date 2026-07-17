import { getAccessToken, signOut } from './auth'

const BASE_URL = (typeof import.meta !== 'undefined' && (import.meta as any).env?.VITE_API_BASE_URL) ?? 'http://localhost:8000'

/** Default request timeout in milliseconds (30 seconds) */
const DEFAULT_TIMEOUT_MS = 30_000

/* ── Error class ─────────────────────────────────────────────────────────── */

export class ApiError extends Error {
  constructor(
    public status: number,
    message: string,
    public code?: string,
  ) {
    super(message)
    this.name = 'ApiError'
  }

  /** Whether this is a network / timeout error (no HTTP response) */
  get isNetworkError(): boolean {
    return this.status === 0
  }

  /** Whether this is a 401/403 authentication error */
  get isAuthError(): boolean {
    return this.status === 401 || this.status === 403
  }
}

/* ── Client factory ──────────────────────────────────────────────────────── */

export type ClientOptions = {
  /** Request timeout in milliseconds (default: 30000) */
  timeout?: number
}

export function createClient(options?: ClientOptions) {
  const timeout = options?.timeout ?? DEFAULT_TIMEOUT_MS

  async function request<T>(method: string, path: string, body?: any): Promise<T> {
    const token = await getAccessToken()

    const isFormData = body && (body instanceof FormData || body.constructor?.name === 'FormData' || body.append !== undefined)
    const headers: Record<string, string> = {}
    if (!isFormData) {
      headers['Content-Type'] = 'application/json'
    }
    if (token) headers['Authorization'] = `Bearer ${token}`

    // AbortController for timeout
    const controller = new AbortController()
    const timeoutId = setTimeout(() => controller.abort(), timeout)

    let res: Response
    try {
      res = await fetch(`${BASE_URL}${path}`, {
        method,
        headers,
        body: body != null ? (isFormData ? body : JSON.stringify(body)) : undefined,
        signal: controller.signal,
      })
    } catch (err) {
      clearTimeout(timeoutId)

      if (err instanceof DOMException && err.name === 'AbortError') {
        throw new ApiError(0, `Request timed out after ${timeout}ms: ${method} ${path}`, 'TIMEOUT')
      }

      // Network failure (offline, DNS, CORS, etc.)
      throw new ApiError(0, `Network error: ${(err as Error).message ?? 'Failed to fetch'}`, 'NETWORK_ERROR')
    } finally {
      clearTimeout(timeoutId)
    }

    // 401 → auto sign-out
    if (res.status === 401) {
      await signOut()
      throw new ApiError(401, 'Session expired — signed out', 'UNAUTHORIZED')
    }

    if (!res.ok) {
      const detail = await res.json().catch(() => ({ detail: res.statusText }))
      throw new ApiError(
        res.status,
        detail?.detail ?? `${method} ${path} → ${res.status}`,
        `HTTP_${res.status}`,
      )
    }

    if (res.status === 204 || res.headers.get('content-length') === '0') {
      return undefined as T
    }

    return res.json() as Promise<T>
  }

  return {
    get: <T>(path: string) => request<T>('GET', path),
    post: <T>(path: string, body: unknown) => request<T>('POST', path, body),
    put: <T>(path: string, body: unknown) => request<T>('PUT', path, body),
    patch: <T>(path: string, body: unknown) => request<T>('PATCH', path, body),
    delete: <T>(path: string) => request<T>('DELETE', path),
  }
}
