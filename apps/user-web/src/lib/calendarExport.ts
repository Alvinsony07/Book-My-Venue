/**
 * Calendar export helpers — generates Google Calendar links and ICS file downloads.
 * No external dependencies required.
 */

// ── Types ────────────────────────────────────────────────────────────────────
export interface CalendarEvent {
  title: string
  description: string
  location: string
  startsAt: Date
  endsAt: Date
}

// ── Google Calendar URL ──────────────────────────────────────────────────────
function toGoogleDateStr(d: Date): string {
  return d.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '')
}

export function googleCalendarUrl(event: CalendarEvent): string {
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: event.title,
    dates: `${toGoogleDateStr(event.startsAt)}/${toGoogleDateStr(event.endsAt)}`,
    details: event.description,
    location: event.location,
  })
  return `https://www.google.com/calendar/render?${params.toString()}`
}

// ── ICS file download ────────────────────────────────────────────────────────
function toIcsDateStr(d: Date): string {
  return d.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '')
}

function escapeIcsText(text: string): string {
  return text.replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\n/g, '\\n')
}

export function generateIcsContent(event: CalendarEvent): string {
  const uid = `${Date.now()}-${Math.random().toString(36).slice(2)}@bookmyown.app`
  return [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//BookMyOwn//Booking//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `UID:${uid}`,
    `DTSTART:${toIcsDateStr(event.startsAt)}`,
    `DTEND:${toIcsDateStr(event.endsAt)}`,
    `SUMMARY:${escapeIcsText(event.title)}`,
    `DESCRIPTION:${escapeIcsText(event.description)}`,
    `LOCATION:${escapeIcsText(event.location)}`,
    `DTSTAMP:${toIcsDateStr(new Date())}`,
    'STATUS:CONFIRMED',
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n')
}

export function downloadIcsFile(event: CalendarEvent): void {
  const content = generateIcsContent(event)
  const blob = new Blob([content], { type: 'text/calendar;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `booking-${event.title.toLowerCase().replace(/\s+/g, '-')}.ics`
  document.body.appendChild(a)
  a.click()
  document.body.removeChild(a)
  URL.revokeObjectURL(url)
}
