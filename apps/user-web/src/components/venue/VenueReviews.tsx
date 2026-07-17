import { useQuery } from '@tanstack/react-query'
import { createClient, reviewEndpoints } from '@bookmyown/api-client'
import type { ReviewOut } from '@bookmyown/api-client'

// ── Star Icon ─────────────────────────────────────────────────────────────────
function StarIcon({ filled }: { filled: boolean }) {
  return (
    <svg
      className={`h-5 w-5 ${filled ? 'text-zinc-900 dark:text-zinc-100' : 'text-zinc-300 dark:text-zinc-700'}`}
      fill={filled ? 'currentColor' : 'none'}
      stroke="currentColor"
      viewBox="0 0 24 24"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.5}
        d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z"
      />
    </svg>
  )
}

// ── Category Bar ──────────────────────────────────────────────────────────────
function CategoryBar({ label, value }: { label: string; value: number | null }) {
  const pct = value ? (value / 5) * 100 : 0
  return (
    <div className="flex items-center justify-between">
      <span className="text-sm text-zinc-600 dark:text-zinc-400">{label}</span>
      <div className="flex items-center gap-2">
        <div className="h-1.5 w-24 rounded-full bg-zinc-100 overflow-hidden dark:bg-ink-800">
          <div
            className="h-full rounded-full bg-zinc-900 dark:bg-zinc-200 transition-all duration-500"
            style={{ width: `${pct}%` }}
          />
        </div>
        <span className="text-xs text-zinc-500 w-6 text-right">
          {value ? value.toFixed(1) : '–'}
        </span>
      </div>
    </div>
  )
}

// ── Single Review Card ────────────────────────────────────────────────────────
function ReviewCard({ review }: { review: ReviewOut }) {
  const date = new Date(review.created_at).toLocaleDateString('en-IN', {
    month: 'long',
    year: 'numeric',
  })

  return (
    <div className="space-y-3 py-6 border-b border-zinc-100 dark:border-ink-800 last:border-0">
      {/* Author + date */}
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-brand/10 text-brand font-semibold text-sm">
          {review.author?.full_name?.charAt(0)?.toUpperCase() ?? 'U'}
        </div>
        <div>
          <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
            {review.author?.full_name ?? 'Anonymous'}
          </p>
          <p className="text-xs text-zinc-400">{date}</p>
        </div>
      </div>

      {/* Stars */}
      <div className="flex items-center gap-0.5">
        {Array.from({ length: 5 }).map((_, i) => (
          <StarIcon key={i} filled={i < review.rating} />
        ))}
      </div>

      {/* Comment */}
      {review.comment && (
        <p className="text-sm text-zinc-700 leading-relaxed dark:text-zinc-300">{review.comment}</p>
      )}

      {/* Owner reply */}
      {review.owner_reply && (
        <div className="ml-4 mt-2 rounded-xl bg-zinc-50 px-4 py-3 dark:bg-ink-900 border-l-2 border-brand/30">
          <p className="text-xs font-semibold text-zinc-500 mb-1">Owner's Response</p>
          <p className="text-sm text-zinc-600 dark:text-zinc-400">{review.owner_reply}</p>
        </div>
      )}
    </div>
  )
}

// ── Empty State ───────────────────────────────────────────────────────────────
function EmptyReviews() {
  return (
    <div>
      {/* Header */}
      <div className="mb-8 flex items-center gap-3">
        <div className="flex items-center gap-1.5">
          {Array.from({ length: 5 }).map((_, i) => (
            <StarIcon key={i} filled={false} />
          ))}
        </div>
        <h2 className="text-xl font-semibold text-zinc-900 dark:text-zinc-100">No reviews yet</h2>
      </div>

      {/* Empty state card */}
      <div className="rounded-2xl border border-zinc-100 bg-zinc-50 px-8 py-12 text-center dark:border-ink-800 dark:bg-ink-900">
        <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-white shadow-sm dark:bg-ink-800">
          <svg className="h-7 w-7 text-zinc-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
            />
          </svg>
        </div>
        <h3 className="text-base font-semibold text-zinc-900 dark:text-zinc-100">Be the first to review</h3>
        <p className="mt-2 max-w-xs mx-auto text-sm text-zinc-500 leading-relaxed">
          This venue hasn't been reviewed yet. Book it and share your experience with the community.
        </p>
      </div>

      {/* Category placeholders */}
      <div className="mt-6 grid grid-cols-2 gap-x-8 gap-y-4">
        {['Cleanliness', 'Accuracy', 'Value', 'Location', 'Communication', 'Check-in'].map((cat) => (
          <CategoryBar key={cat} label={cat} value={null} />
        ))}
      </div>
    </div>
  )
}

// ── Main Component ────────────────────────────────────────────────────────────
type Props = {
  venueId: string
}

export function VenueReviews({ venueId }: Props) {
  const client = createClient()

  const { data, isLoading } = useQuery({
    queryKey: ['venue-reviews', venueId],
    queryFn: () => reviewEndpoints(client).getVenueReviews(venueId),
    enabled: !!venueId,
  })

  if (isLoading) {
    return (
      <div className="animate-pulse space-y-4">
        <div className="h-6 w-40 rounded bg-zinc-100 dark:bg-ink-800" />
        <div className="h-32 rounded-2xl bg-zinc-100 dark:bg-ink-800" />
      </div>
    )
  }

  if (!data || data.total_reviews === 0) {
    return <EmptyReviews />
  }

  const summary = data

  return (
    <div>
      {/* Header with aggregate rating */}
      <div className="mb-8 flex items-center gap-3">
        <div className="flex items-center gap-1.5">
          {Array.from({ length: 5 }).map((_, i) => (
            <StarIcon key={i} filled={i < Math.round(summary.average_rating ?? 0)} />
          ))}
        </div>
        <h2 className="text-xl font-semibold text-zinc-900 dark:text-zinc-100">
          {summary.average_rating?.toFixed(1)} · {summary.total_reviews} review{summary.total_reviews !== 1 ? 's' : ''}
        </h2>
      </div>

      {/* Category breakdown */}
      <div className="mb-8 grid grid-cols-2 gap-x-8 gap-y-4">
        <CategoryBar label="Cleanliness" value={summary.avg_cleanliness} />
        <CategoryBar label="Accuracy" value={summary.avg_accuracy} />
        <CategoryBar label="Value" value={summary.avg_value} />
        <CategoryBar label="Location" value={summary.avg_location} />
        <CategoryBar label="Communication" value={summary.avg_communication} />
        <CategoryBar label="Check-in" value={summary.avg_checkin} />
      </div>

      {/* Individual reviews */}
      <div>
        {summary.reviews.map((review) => (
          <ReviewCard key={review.id} review={review} />
        ))}
      </div>
    </div>
  )
}
