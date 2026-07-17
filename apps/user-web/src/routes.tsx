import { lazy, Suspense } from 'react'
import { createBrowserRouter } from 'react-router-dom'
import { ProtectedRoute } from './components/ProtectedRoute'
import { LoadingScreen } from '@bookmyown/ui'

/* ── Lazy-loaded pages (code splitting) ─────────────────────────────────── */
const Landing = lazy(() => import('./pages/Landing'))
const Search = lazy(() => import('./pages/Search'))
const VenueDetails = lazy(() => import('./pages/VenueDetails'))
const MyBookings = lazy(() => import('./pages/MyBookings'))
const Login = lazy(() => import('./pages/Login'))
const LoginSuccess = lazy(() => import('./pages/LoginSuccess'))
const Register = lazy(() => import('./pages/Register'))
const RegisterSuccess = lazy(() => import('./pages/RegisterSuccess'))
const Checkout = lazy(() => import('./pages/Checkout'))
const BookingDetails = lazy(() => import('./pages/BookingDetails'))
const Payment = lazy(() => import('./pages/Payment'))
const Profile = lazy(() => import('./pages/Profile'))
const Notifications = lazy(() => import('./pages/Notifications'))
const PaymentResult = lazy(() => import('./pages/PaymentResult'))
const DeepResearch = lazy(() => import('./pages/DeepResearch'))
const SavedVenues = lazy(() => import('./pages/SavedVenues'))
const NotFound = lazy(() => import('./pages/NotFound'))

/** Wraps lazy pages with Suspense fallback */
function LazyPage({ children }: { children: React.ReactNode }) {
  return <Suspense fallback={<LoadingScreen />}>{children}</Suspense>
}

/** Wraps lazy pages that also require authentication */
function ProtectedLazyPage({ children }: { children: React.ReactNode }) {
  return (
    <ProtectedRoute>
      <Suspense fallback={<LoadingScreen />}>{children}</Suspense>
    </ProtectedRoute>
  )
}

export const router = createBrowserRouter([
  // ── Public routes ──────────────────────────────────────────────────────
  { path: '/', element: <LazyPage><Landing /></LazyPage> },
  { path: '/venues', element: <LazyPage><Search /></LazyPage> },
  { path: '/venues/:id', element: <LazyPage><VenueDetails /></LazyPage> },
  { path: '/login', element: <LazyPage><Login /></LazyPage> },
  { path: '/login/success', element: <LazyPage><LoginSuccess /></LazyPage> },
  { path: '/register', element: <LazyPage><Register /></LazyPage> },
  { path: '/register/success', element: <LazyPage><RegisterSuccess /></LazyPage> },

  // ── Protected routes ───────────────────────────────────────────────────
  { path: '/checkout', element: <ProtectedLazyPage><Checkout /></ProtectedLazyPage> },
  { path: '/my-bookings', element: <ProtectedLazyPage><MyBookings /></ProtectedLazyPage> },
  { path: '/bookings/:id', element: <ProtectedLazyPage><BookingDetails /></ProtectedLazyPage> },
  { path: '/payment/:bookingId', element: <ProtectedLazyPage><Payment /></ProtectedLazyPage> },
  { path: '/profile', element: <ProtectedLazyPage><Profile /></ProtectedLazyPage> },
  { path: '/notifications', element: <ProtectedLazyPage><Notifications /></ProtectedLazyPage> },
  { path: '/payment/result', element: <ProtectedLazyPage><PaymentResult /></ProtectedLazyPage> },
  { path: '/deep-research', element: <ProtectedLazyPage><DeepResearch /></ProtectedLazyPage> },
  { path: '/saved', element: <ProtectedLazyPage><SavedVenues /></ProtectedLazyPage> },

  // ── Error pages ────────────────────────────────────────────────────────
  { path: '/403', element: <LazyPage><div className="min-h-screen flex items-center justify-center"><p className="text-zinc-500">Access denied.</p></div></LazyPage> },
  { path: '*', element: <LazyPage><NotFound /></LazyPage> },
])
