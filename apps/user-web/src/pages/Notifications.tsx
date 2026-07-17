import { useNavigate } from 'react-router-dom'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { createClient, notificationEndpoints } from '@bookmyown/api-client'
import { AppNavbar } from '../components/shared/AppNavbar'
import { NotificationList, NotificationView, Skeleton, Button, EmptyState } from '@bookmyown/ui'
import { getNotificationPath } from '@bookmyown/ui'

// ─── Skeleton ────────────────────────────────────────────────────────────────
function NotificationsSkeleton() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-8 space-y-6">
      <Skeleton className="h-10 w-48 rounded-2xl" />
      <Skeleton className="h-4 w-72 rounded-lg" />
      <div className="rounded-2xl border border-zinc-100 bg-white shadow-sm divide-y divide-zinc-100 dark:border-ink-800 dark:bg-ink-900 dark:divide-ink-800">
        {Array.from({ length: 5 }, (_, i) => (
          <div key={i} className="flex items-start gap-3.5 p-5">
            <Skeleton variant="avatar" className="h-9 w-9 rounded-xl" />
            <div className="flex-1 space-y-2 pt-0.5">
              <Skeleton className="h-3.5 w-32" />
              <Skeleton className="h-3 w-full" />
              <Skeleton className="h-3 w-2/3" />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

// ─── Error state ─────────────────────────────────────────────────────────────
function NotificationsError({ onRetry }: { onRetry: () => void }) {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16">
      <EmptyState
        title="Couldn't load notifications"
        description="We had trouble fetching your updates. Please try again."
        icon={
          <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
          </svg>
        }
        action={<Button onClick={onRetry}>Retry</Button>}
      />
    </div>
  )
}

// ─── Empty state ──────────────────────────────────────────────────────────────
function NotificationsEmpty() {
  return (
    <EmptyState
      title="No notifications yet"
      description="We'll let you know when something needs your attention."
      icon={
        <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
        </svg>
      }
    />
  )
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function Notifications() {
  const client = createClient()
  const queryClient = useQueryClient()
  const navigate = useNavigate()

  const {
    data: notifications = [],
    isLoading,
    isError,
    refetch,
  } = useQuery({
    queryKey: ['notifications'],
    queryFn: () => notificationEndpoints(client).list(),
    staleTime: 30 * 1000,
  })

  const markReadMutation = useMutation({
    mutationFn: (id: string) => notificationEndpoints(client).markRead(id),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ['notifications'] })
    },
  })

  const markAllReadMutation = useMutation({
    mutationFn: (ids: string[]) =>
      Promise.all(ids.map((id) => notificationEndpoints(client).markRead(id))),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ['notifications'] })
    },
  })

  const unreadIds = notifications.filter((n) => n.read_at == null).map((n) => n.id)

  const handleOpen = (notification: NotificationView) => {
    if (notification.read_at == null) {
      markReadMutation.mutate(notification.id)
    }
    const path = getNotificationPath(notification)
    if (path) navigate(path)
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-white dark:bg-ink-950">
        <AppNavbar />
        <NotificationsSkeleton />
      </div>
    )
  }

  if (isError) {
    return (
      <div className="min-h-screen bg-white dark:bg-ink-950">
        <AppNavbar />
        <NotificationsError onRetry={() => void refetch()} />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-white dark:bg-ink-950">
      <AppNavbar />

      <div className="mx-auto max-w-3xl px-4 py-8">
        {/* ── Page header ─────────────────────────── */}
        <div className="mb-8 flex items-start justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100">Notifications</h1>
            <p className="mt-1.5 text-sm text-zinc-500">
              Booking updates, confirmations, and reminders.
            </p>
          </div>
          {unreadIds.length > 0 && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => markAllReadMutation.mutate(unreadIds)}
              loading={markAllReadMutation.isPending}
            >
              Mark all as read
            </Button>
          )}
        </div>

        {/* ── Notification list ───────────────────── */}
        {notifications.length === 0 ? (
          <NotificationsEmpty />
        ) : (
          <div className="rounded-2xl border border-zinc-100 bg-white shadow-sm overflow-hidden dark:border-ink-800 dark:bg-ink-900">
            <NotificationList notifications={notifications} onOpen={handleOpen} />
          </div>
        )}
      </div>
    </div>
  )
}
