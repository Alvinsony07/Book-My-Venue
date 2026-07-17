import { cn } from './lib/utils'

type SkeletonProps = {
  className?: string
  /** Shape variant for common patterns */
  variant?: 'text' | 'circle' | 'card' | 'avatar'
  style?: React.CSSProperties
}

const variantClasses: Record<string, string> = {
  text: 'h-4 w-full rounded',
  circle: 'rounded-full',
  card: 'h-48 w-full rounded-xl',
  avatar: 'h-10 w-10 rounded-full',
}

export function Skeleton({ className, variant, style }: SkeletonProps) {
  return (
    <div
      className={cn(
        'relative overflow-hidden bg-zinc-200/70 dark:bg-ink-800',
        variant && variantClasses[variant],
        !variant && 'rounded-md',
        className,
      )}
      style={style}
      role="status"
      aria-label="Loading"
    >
      <div className="shimmer absolute inset-0" />
    </div>
  )
}

/** Pre-composed skeleton for a venue card placeholder */
export function VenueCardSkeleton() {
  return (
    <div className="rounded-xl border border-zinc-100 bg-white p-0 dark:border-ink-800 dark:bg-ink-900">
      <Skeleton className="h-48 w-full rounded-t-xl rounded-b-none" />
      <div className="space-y-3 p-4">
        <Skeleton className="h-5 w-3/4" />
        <Skeleton className="h-4 w-1/2" />
        <div className="flex items-center justify-between pt-2">
          <Skeleton className="h-6 w-24" />
          <Skeleton className="h-8 w-20 rounded-lg" />
        </div>
      </div>
    </div>
  )
}

/** Pre-composed skeleton for a dashboard metric card */
export function MetricCardSkeleton() {
  return (
    <div className="rounded-xl border border-zinc-100 bg-white p-5 dark:border-ink-800 dark:bg-ink-900">
      <Skeleton className="h-4 w-24 mb-3" />
      <Skeleton className="h-8 w-32 mb-2" />
      <Skeleton className="h-3 w-16" />
    </div>
  )
}
