import { lazy, Suspense } from 'react'
import { createBrowserRouter, Navigate } from 'react-router-dom'
import { ProtectedRoute } from './components/ProtectedRoute'
import { LoadingScreen } from '@bookmyown/ui'

/* ── Lazy-loaded pages (code splitting) ─────────────────────────────────── */
const Dashboard = lazy(() => import('./pages/Dashboard'))
const Login = lazy(() => import('./pages/Login'))
const LoginSuccess = lazy(() => import('./pages/LoginSuccess'))
const Forbidden = lazy(() => import('./pages/Forbidden'))
const NotFound = lazy(() => import('./pages/NotFound'))
const ComingSoon = lazy(() => import('./pages/ComingSoon'))
const Bookings = lazy(() => import('./pages/Bookings'))
const Users = lazy(() => import('./pages/Users'))
const VenueOwners = lazy(() => import('./pages/VenueOwners'))
const VenueApprovals = lazy(() => import('./pages/VenueApprovals'))
const Amenities = lazy(() => import('./pages/Amenities'))
const Categories = lazy(() => import('./pages/Categories'))
const AuditLog = lazy(() => import('./pages/AuditLog'))
const DeepResearchInsights = lazy(() => import('./pages/DeepResearchInsights'))

function LazyPage({ children }: { children: React.ReactNode }) {
  return <Suspense fallback={<LoadingScreen />}>{children}</Suspense>
}

function ProtectedLazyPage({ children }: { children: React.ReactNode }) {
  return (
    <ProtectedRoute>
      <Suspense fallback={<LoadingScreen />}>{children}</Suspense>
    </ProtectedRoute>
  )
}

export const router = createBrowserRouter([
  // Auth
  { path: '/login', element: <LazyPage><Login /></LazyPage> },
  { path: '/login/success', element: <LazyPage><LoginSuccess /></LazyPage> },
  { path: '/403', element: <LazyPage><Forbidden /></LazyPage> },

  // Root → dashboard
  { path: '/', element: <Navigate to="/dashboard" replace /> },

  // Protected routes
  { path: '/dashboard', element: <ProtectedLazyPage><Dashboard /></ProtectedLazyPage> },
  { path: '/venues/pending', element: <ProtectedLazyPage><VenueApprovals /></ProtectedLazyPage> },
  { path: '/users', element: <ProtectedLazyPage><Users /></ProtectedLazyPage> },
  { path: '/owners', element: <ProtectedLazyPage><VenueOwners /></ProtectedLazyPage> },
  { path: '/amenities', element: <ProtectedLazyPage><Amenities /></ProtectedLazyPage> },
  { path: '/categories', element: <ProtectedLazyPage><Categories /></ProtectedLazyPage> },
  { path: '/bookings', element: <ProtectedLazyPage><Bookings /></ProtectedLazyPage> },
  { path: '/audit-log', element: <ProtectedLazyPage><AuditLog /></ProtectedLazyPage> },
  { path: '/deep-research-insights', element: <ProtectedLazyPage><DeepResearchInsights /></ProtectedLazyPage> },
  {
    path: '/settings',
    element: (
      <ProtectedLazyPage>
        <ComingSoon
          title="Admin Settings"
          description="System configuration, notification settings, and platform-wide preferences. Coming soon."
        />
      </ProtectedLazyPage>
    ),
  },

  // Catch-all → 404
  { path: '*', element: <LazyPage><NotFound /></LazyPage> },
])
