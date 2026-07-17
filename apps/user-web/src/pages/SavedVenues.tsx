import { useQuery } from '@tanstack/react-query'
import { createClient, venueEndpoints } from '@bookmyown/api-client'
import { useNavigate } from 'react-router-dom'
import { AppNavbar } from '../components/shared/AppNavbar'
import { VenueCard } from '../components/home/VenueCard'
import { VenueCardSkeleton, EmptyState, Button } from '@bookmyown/ui'
import { useLikes } from '../lib/useLikes'

export default function SavedVenues() {
  const navigate = useNavigate()
  const client = createClient()
  const { likedVenueIds } = useLikes()

  const { data: venues, isLoading } = useQuery({
    queryKey: ['saved-venues', likedVenueIds],
    queryFn: async () => {
      const endpoints = venueEndpoints(client)
      const promises = likedVenueIds.map(id => endpoints.getVenue(id))
      const results = await Promise.all(promises)
      return results.map(venue => {
        const coverPhoto = venue.photos?.find(p => p.is_cover) || venue.photos?.[0]
        return {
          ...venue,
          cover_photo_url: coverPhoto?.image_url || null
        }
      })
    },
    enabled: likedVenueIds.length > 0,
  })

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-ink-950">
      <AppNavbar />
      <main className="mx-auto max-w-7xl px-4 sm:px-6 py-10" id="main-content">
        <div className="mb-8">
          <h1 className="text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl dark:text-zinc-100">
            Saved Venues
          </h1>
          <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">
            Your favourite venues, all in one place.
          </p>
        </div>

        {isLoading ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {Array.from({ length: 4 }, (_, i) => (
              <VenueCardSkeleton key={i} />
            ))}
          </div>
        ) : !venues || venues.length === 0 ? (
          <EmptyState
            title="No saved venues yet"
            description="As you search, click the heart icon to save your favorite venues here."
            icon={
              <svg className="h-8 w-8 text-zinc-300 dark:text-zinc-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
            }
            action={
              <Button onClick={() => navigate('/venues')}>
                Start Exploring
              </Button>
            }
          />
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {venues.map((venue, i) => (
              <div key={venue.id} className="card-enter" style={{ animationDelay: `${i * 60}ms` }}>
                <VenueCard
                  venue={venue as any}
                  onClick={() => navigate(`/venues/${venue.id}`)}
                />
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  )
}
