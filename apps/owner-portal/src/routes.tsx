import { lazy, Suspense } from 'react'
import { createBrowserRouter, Outlet } from 'react-router-dom'
import { ProtectedRoute } from './components/ProtectedRoute'
import { OwnerLayout } from './components/OwnerLayout'
import { LoadingScreen, ForbiddenState, Button } from '@bookmyown/ui'

/* ── Lazy-loaded pages (code splitting) ─────────────────────────────────── */
const Dashboard = lazy(() => import('./pages/Dashboard'))
const ManageVenues = lazy(() => import('./pages/ManageVenues'))
const Bookings = lazy(() => import('./pages/Bookings'))
const Financials = lazy(() => import('./pages/Financials'))
const Login = lazy(() => import('./pages/Login'))
const Register = lazy(() => import('./pages/Register'))
const RegisterSuccess = lazy(() => import('./pages/RegisterSuccess'))
const LoginSuccess = lazy(() => import('./pages/LoginSuccess'))
const PendingApproval = lazy(() => import('./pages/PendingApproval'))
const Rejected = lazy(() => import('./pages/Rejected'))
const CreateVenueWizard = lazy(() => import('./pages/venues/CreateVenueWizard'))
const VenueOverview = lazy(() => import('./pages/venues/VenueOverview'))
const VenueEdit = lazy(() => import('./pages/venues/VenueEdit'))
const VenueCalendarManagement = lazy(() => import('./pages/venues/VenueCalendarManagement'))
const VenuePricingRules = lazy(() => import('./pages/venues/VenuePricingRules'))
const BookingDetail = lazy(() => import('./pages/bookings/BookingDetail'))

function LazyPage({ children }: { children: React.ReactNode }) {
  return <Suspense fallback={<LoadingScreen />}>{children}</Suspense>
}

// Placeholders for future pages
const Placeholder = ({ title }: { title: string }) => (
  <div className="p-6 animate-in">
    <h2 className="text-xl font-semibold mb-4 text-zinc-900 dark:text-zinc-100">{title}</h2>
    <p className="text-zinc-500 dark:text-zinc-400">This page is under construction.</p>
  </div>
)

// Proper 403 page for owner portal
function OwnerForbidden() {
  return (
    <ForbiddenState
      title="Owner Access Required"
      message="You need a venue owner account to access this portal."
      action={
        <div className="flex flex-col items-center gap-3 sm:flex-row">
          <Button onClick={() => window.location.href = '/login'}>
            Sign in
          </Button>
          <Button variant="secondary" onClick={() => window.location.href = '/register'}>
            Register as owner
          </Button>
        </div>
      }
    />
  )
}

export const router = createBrowserRouter([
  // Auth (public)
  { path: '/login', element: <LazyPage><Login /></LazyPage> },
  { path: '/register', element: <LazyPage><Register /></LazyPage> },
  { path: '/register/success', element: <LazyPage><RegisterSuccess /></LazyPage> },
  { path: '/login/success', element: <LazyPage><LoginSuccess /></LazyPage> },
  { path: '/pending-approval', element: <LazyPage><PendingApproval /></LazyPage> },
  { path: '/rejected', element: <LazyPage><Rejected /></LazyPage> },
  { path: '/403', element: <OwnerForbidden /> },

  // Protected owner routes
  {
    path: '/',
    element: (
      <ProtectedRoute>
        <OwnerLayout pageTitle="BookMyOwn Owner">
          <Suspense fallback={<LoadingScreen />}>
            <Outlet />
          </Suspense>
        </OwnerLayout>
      </ProtectedRoute>
    ),
    children: [
      { index: true, element: <Dashboard /> },

      // Venues
      { path: 'venues', element: <ManageVenues /> },
      { path: 'venues/new', element: <CreateVenueWizard /> },
      { path: 'venues/:venueId/overview', element: <VenueOverview /> },
      { path: 'venues/:venueId/edit/*', element: <VenueEdit /> },
      { path: 'venues/:venueId/calendar', element: <VenueCalendarManagement /> },
      { path: 'venues/:venueId/pricing-rules', element: <VenuePricingRules /> },

      // Bookings
      { path: 'bookings', element: <Bookings /> },
      { path: 'bookings/:bookingId', element: <BookingDetail /> },

      // Financials
      {
        path: 'financials',
        children: [
          { index: true, element: <Financials /> },
          { path: 'ledger', element: <Placeholder title="Ledger" /> },
          { path: 'payouts', element: <Placeholder title="Payouts" /> }
        ]
      },

      // Notifications
      { path: 'notifications', element: <Placeholder title="Notifications" /> },

      // Settings
      {
        path: 'settings',
        children: [
          { index: true, element: <Placeholder title="Settings Overview" /> },
          { path: 'profile', element: <Placeholder title="Profile Settings" /> },
          { path: 'account', element: <Placeholder title="Account Settings" /> }
        ]
      }
    ]
  }
])
