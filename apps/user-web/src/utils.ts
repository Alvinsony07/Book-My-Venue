export function formatPrice(paise: number | null): string {
  if (paise == null) return 'Price on request'
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(paise / 100)
}

export function formatTime(isoTime: string): string {
  // isoTime can be "HH:MM:SS" or full ISO datetime
  const t = isoTime.length <= 8 ? `1970-01-01T${isoTime}` : isoTime
  return new Date(t).toLocaleTimeString('en-IN', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  })
}

export function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString('en-IN', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })
}

/** Returns YYYY-MM-DD for a given Date */
export function toDateString(d: Date): string {
  return d.toISOString().slice(0, 10)
}

/** Adds `n` months to a date, returns new Date */
export function addMonths(d: Date, n: number): Date {
  const result = new Date(d)
  result.setMonth(result.getMonth() + n)
  return result
}

/** Build ISO datetime string for a given date + HH:MM time string, in venue timezone.
 *  We produce a plain local datetime and let the backend handle tz via the venue. */
export function buildISODateTime(date: string, time: string): string {
  return `${date}T${time}:00`
}

export const VENUE_TYPE_LABELS: Record<string, string> = {
  banquet_hall: 'Banquet Hall',
  wedding_hall: 'Wedding Hall',
  auditorium: 'Auditorium',
  conference_room: 'Conference Room',
  club: 'Club',
  rooftop: 'Rooftop',
  resort: 'Resort',
  lawn: 'Lawn',
  event_space: 'Event Space',
  meeting_room: 'Meeting Room',
}

export function toUtcIso(value?: string | null) {
  if (!value) return undefined

  return new Date(value).toISOString()
}

// === NEW TIMEZONE-AWARE HELPERS (Safe to add) ===
export function formatDateTz(iso: string, timezone: string = 'Asia/Kolkata'): string {
  const date = new Date(iso)
  return date.toLocaleDateString('en-IN', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: timezone,
  })
}

export function formatTimeTz(iso: string, timezone: string = 'Asia/Kolkata'): string {
  const date = new Date(iso)
  return date.toLocaleTimeString('en-IN', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
    timeZone: timezone,
  })
}

export function formatDateRangeTz(
  startIso: string,
  endIso: string,
  timezone: string = 'Asia/Kolkata'
): string {
  const startFormatted = formatDateTz(startIso, timezone)
  const endFormatted = formatDateTz(endIso, timezone)

  return startFormatted === endFormatted 
    ? startFormatted 
    : `${startFormatted} — ${endFormatted}`
}

/* ── Text utilities ──────────────────────────────────────────────────────── */

/** Pluralize a word based on count: `pluralize(3, 'venue')` → "3 venues" */
export function pluralize(count: number, singular: string, plural?: string): string {
  const word = count === 1 ? singular : (plural ?? `${singular}s`)
  return `${count} ${word}`
}

/** Truncate text with ellipsis: `truncate('long text', 10)` → "long te..." */
export function truncateText(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text
  return text.slice(0, maxLength - 3) + '...'
}

/** Human-readable relative time: "2 hours ago", "just now", "in 3 days" */
export function relativeTime(iso: string): string {
  const now = Date.now()
  const target = new Date(iso).getTime()
  const diffMs = now - target
  const absDiff = Math.abs(diffMs)
  const isFuture = diffMs < 0

  const seconds = Math.floor(absDiff / 1000)
  const minutes = Math.floor(seconds / 60)
  const hours = Math.floor(minutes / 60)
  const days = Math.floor(hours / 24)

  let label: string
  if (seconds < 60) label = 'just now'
  else if (minutes < 60) label = `${minutes}m`
  else if (hours < 24) label = `${hours}h`
  else if (days < 30) label = pluralize(days, 'day')
  else label = formatDate(iso)

  if (label === 'just now') return label
  return isFuture ? `in ${label}` : `${label} ago`
}

/** Format a large number compactly: 1200 → "1.2K", 1500000 → "1.5M" */
export function compactNumber(n: number): string {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1).replace(/\.0$/, '')}M`
  if (n >= 1_000) return `${(n / 1_000).toFixed(1).replace(/\.0$/, '')}K`
  return n.toString()
}
