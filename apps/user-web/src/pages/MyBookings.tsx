import { useMemo, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'

import { createClient, bookingEndpoints } from '@bookmyown/api-client'

import { EmptyState, ErrorState, Button, LoadingScreen, Tabs, Badge } from '@bookmyown/ui'

import { AppNavbar } from '../components/shared/AppNavbar'

import type { BookingOut } from '../types'

import BookingCard from '../components/booking/BookingCard'
import BookingStatusBadge from '../components/booking/BookingStatusBadge'
import { UserReservations } from '../components/booking/UserReservations'

import { formatDate } from '../utils'

const CANCELLED_STATUSES = [
  'user_cancelled',
  'admin_cancelled',
  'owner_rejected',
  'conflict_cancelled',
  'hold_expired',
  'request_expired',
  'balance_overdue_cancelled',
]

/* ── Featured Booking Hero ─────────────────────────────────────────────── */

function FeaturedBookingHero({ booking }: { booking: BookingOut }) {
  const needsAction =
    booking.status === 'owner_accepted' ||
    booking.status === 'payment_pending' ||
    (booking.status === 'confirmed' &&
      booking.payment_status === 'advance_paid' &&
      booking.balance_due_paise > 0)

  return (
    <div className="mb-10 overflow-hidden rounded-3xl border border-zinc-200 bg-white shadow-sm dark:border-ink-700 dark:bg-ink-900 card-enter">
      <div className="grid lg:grid-cols-2">
        <div className="aspect-[16/9] lg:aspect-auto">
          {booking.venue_cover_photo_url ? (
            <img
              src={booking.venue_cover_photo_url}
              alt={booking.venue_name}
              className="h-full w-full object-cover"
              loading="lazy"
            />
          ) : (
            <div className="h-full w-full bg-zinc-100 dark:bg-ink-800 flex items-center justify-center">
              <svg className="h-12 w-12 text-zinc-300 dark:text-ink-600" fill="none" viewBox="0 0 24 24" strokeWidth={1} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="m2.25 15.75 5.159-5.159a2.25 2.25 0 0 1 3.182 0l5.159 5.159m-1.5-1.5 1.409-1.409a2.25 2.25 0 0 1 3.182 0l2.909 2.909M3.75 21h16.5A2.25 2.25 0 0 0 22.5 18.75V5.25A2.25 2.25 0 0 0 20.25 3H3.75A2.25 2.25 0 0 0 1.5 5.25v13.5A2.25 2.25 0 0 0 3.75 21Z" />
              </svg>
            </div>
          )}
        </div>

        <div className="flex flex-col justify-center p-8 lg:p-10">
          <div className="mb-4 flex items-center gap-2">
            <BookingStatusBadge status={booking.status} />
            {needsAction && <Badge variant="warning" dot>Action Required</Badge>}
          </div>

          <h2 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100">
            {booking.venue_name}
          </h2>

          <p className="mt-2 text-zinc-500">{booking.venue_city}</p>

          <div className="mt-8 grid grid-cols-2 gap-6">
            <div>
              <p className="text-xs uppercase tracking-wide text-zinc-400">Event Date</p>
              <p className="mt-1 font-medium text-zinc-900 dark:text-zinc-100">
                {formatDate(booking.starts_at)}
              </p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-wide text-zinc-400">Booking Value</p>
              <p className="mt-1 font-medium text-zinc-900 dark:text-zinc-100">
                {booking.display.quoted_price}
              </p>
            </div>
          </div>

          <Link to={`/bookings/${booking.id}`} className="mt-8">
            <Button>View Booking</Button>
          </Link>
        </div>
      </div>
    </div>
  )
}

/* ── Main Page ─────────────────────────────────────────────────────────── */

export default function MyBookings() {
  const client = createClient()
  const location = useLocation()

  const [masterTab, setMasterTab] = useState<'bookings' | 'reservations'>(
    location.state?.tab === 'reservations' ? 'reservations' : 'bookings'
  )

  const [activeTab, setActiveTab] = useState<string>('upcoming')

  const {
    data: bookings = [],
    isLoading,
    isError,
    refetch,
  } = useQuery<BookingOut[]>({
    queryKey: ['my-bookings'],
    queryFn: () => bookingEndpoints(client).listBookings(),
  })

  const now = new Date()

  const upcomingBookings = bookings.filter(
    (b) => b.status === 'confirmed' && new Date(b.ends_at) > now
  )
  const pendingBookings = bookings.filter(
    (b) => b.status === 'requested' || b.status === 'payment_pending' || b.status === 'owner_accepted'
  )
  const pastBookings = bookings.filter((b) => b.status === 'completed')
  const cancelledBookings = bookings.filter((b) => CANCELLED_STATUSES.includes(b.status))

  const filteredBookings = useMemo(() => {
    switch (activeTab) {
      case 'upcoming': return upcomingBookings
      case 'pending': return pendingBookings
      case 'past': return pastBookings
      case 'cancelled': return cancelledBookings
      default: return []
    }
  }, [activeTab, upcomingBookings, pendingBookings, pastBookings, cancelledBookings])

  const featuredBooking = upcomingBookings[0]

  const bookingTabs = [
    { id: 'upcoming', label: 'Upcoming', count: upcomingBookings.length },
    { id: 'pending', label: 'Pending', count: pendingBookings.length },
    { id: 'past', label: 'Past', count: pastBookings.length },
    { id: 'cancelled', label: 'Cancelled', count: cancelledBookings.length },
  ]

  if (isLoading) return <LoadingScreen />

  if (isError) {
    return (
      <div className="min-h-screen bg-white dark:bg-ink-950">
        <AppNavbar />
        <div className="mx-auto max-w-6xl px-4 py-8">
          <ErrorState
            title="Unable to load bookings"
            message="Failed to load your bookings."
            action={<Button onClick={() => void refetch()}>Retry</Button>}
          />
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-ink-950">
      <AppNavbar />

      <div className="mx-auto max-w-6xl px-4 py-8">
        {/* Page header + Master view switcher */}
        <div className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h1 className="text-4xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100">
              My Bookings
            </h1>
            <p className="mt-2 max-w-2xl text-zinc-500">
              Manage reservations, complete payments, and track upcoming events.
            </p>
          </div>

          {/* Master View Switcher (pills) */}
          <Tabs
            variant="pills"
            tabs={[
              { id: 'bookings', label: 'Platform Bookings' },
              { id: 'reservations', label: 'Venue Requests' },
            ]}
            activeTab={masterTab}
            onChange={(id) => setMasterTab(id as 'bookings' | 'reservations')}
          />
        </div>

        {masterTab === 'reservations' ? (
          <UserReservations />
        ) : (
          <>
            {featuredBooking && <FeaturedBookingHero booking={featuredBooking} />}

            {/* Booking status tabs */}
            <Tabs
              tabs={bookingTabs}
              activeTab={activeTab}
              onChange={setActiveTab}
              className="mb-8"
            />

            {filteredBookings.length === 0 ? (
              <EmptyState
                title={`No ${activeTab} bookings`}
                description="Bookings will appear here once available."
              />
            ) : (
              <div className="space-y-6">
                {filteredBookings.map((booking) => (
                  <BookingCard key={booking.id} booking={booking} />
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  )
}
