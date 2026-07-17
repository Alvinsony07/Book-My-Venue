# BookMyOwn

**BookMyOwn** is a full-stack venue discovery and booking platform built for the Indian market. It connects event organizers with verified venue owners — from intimate cafes and rooftops to grand banquet halls and wedding venues — with instant pricing, real-time availability, and secure online payments.

## ✨ Features

### For Users
- **Smart Venue Search** — Search by name, city, venue type, or keyword with instant results
- **Deep Research** — AI-powered venue sourcing that finds spaces not listed on any platform
- **Instant Booking** — Reserve venues with real-time availability calendars
- **Secure Payments** — Stripe-powered payments with advance token system
- **Saved Venues** — Bookmark and compare venues across sessions
- **Notifications** — Real-time booking status updates and confirmations

### For Venue Owners
- **Owner Portal** — Full dashboard to manage venues, bookings, and availability
- **Dynamic Pricing** — Rule-based pricing for peak/off-peak periods
- **Booking Management** — Accept, reject, or modify reservation requests
- **Analytics** — Revenue charts, upcoming events, and performance metrics

### For Admins
- **Admin Panel** — Approve venues, audit activity, and manage platform operations
- **User Management** — Role-based access control across the platform
- **Deep Research Insights** — Monitor AI-powered research across the platform
- **Audit Log** — Complete activity history with filtering and search

## 🏗️ Architecture

BookMyOwn is built as a **modular monolith** with a pnpm monorepo structure:

```
bookmyown/
├── apps/
│   ├── user-web/         # Customer-facing React SPA (port 5397)
│   ├── owner-portal/     # Venue owner dashboard (port 5398)
│   ├── admin-panel/      # Platform admin dashboard (port 5399)
│   └── api/              # FastAPI (Python) backend
├── packages/
│   ├── ui/               # Shared design system (React components + tokens)
│   ├── api-client/       # Typed API client with timeout + error codes
│   └── assets/           # Shared branding (favicon, logo)
├── docs/                 # Architecture docs, PRDs, deployment guides
├── docker-compose.yml    # Local API development
└── render.yaml           # Render deployment blueprint
```

### Key Design Decisions
- **Three independent SPAs** instead of a single app — each role (user, owner, admin) has distinct UX needs and separate deployment cycles
- **Shared packages** (`@bookmyown/ui`, `@bookmyown/api-client`) eliminate code duplication across apps
- **Auto-generated TypeScript client** from FastAPI's OpenAPI spec ensures frontend-backend type safety
- **Code splitting** — All routes lazy-loaded with `React.lazy()` + `Suspense` for optimal bundle sizes
- **Global error boundaries** — `ErrorBoundary` + `ToastProvider` wrap all 3 apps for crash recovery

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| **Frontend** | React 18, TypeScript, Vite, Tailwind CSS v4 |
| **Design System** | Custom tokens (glassmorphism, animations, shadows, semantic colors) |
| **State** | TanStack Query v5 (with global QueryCache + MutationCache error handlers) |
| **Backend** | FastAPI (Python), Alembic (migrations) |
| **Database** | PostgreSQL via Supabase |
| **Auth** | Supabase Auth (JWT-based) |
| **Payments** | Stripe (INR) |
| **Search** | Hybrid search with Jina AI embeddings |
| **Email** | Resend (primary) + SMTP (fallback) |
| **Deployment** | Vercel (frontends), Render (API), Supabase (database) |
| **Monorepo** | pnpm workspaces |

## 🚀 Getting Started

### Prerequisites
- **Node.js** ≥ 18
- **pnpm** ≥ 9
- **Docker** (for backend API)
- A [Supabase](https://supabase.com) project (free tier works)

### Installation

```bash
# Clone the repository
git clone <repo-url> bookmyown
cd bookmyown

# Install all dependencies
pnpm install

# Copy environment files
cp apps/user-web/.env.example apps/user-web/.env
cp apps/owner-portal/.env.example apps/owner-portal/.env
cp apps/admin-panel/.env.example apps/admin-panel/.env
cp apps/api/.env.example apps/api/.env

# Edit .env files with your Supabase URL and anon key
```

### Running Locally

```bash
# Start all three frontend apps
pnpm dev

# Start the backend API (requires Docker)
pnpm dev:api

# Start everything (frontends + backend)
pnpm dev:all
```

| App | URL |
|-----|-----|
| User Web | http://localhost:5397 |
| Owner Portal | http://localhost:5398 |
| Admin Panel | http://localhost:5399 |
| API | http://localhost:8000 |

### Database Migrations

```bash
pnpm api:migrate        # Run pending migrations
pnpm api:migrate:new    # Create a new migration
pnpm api:migrate:down   # Rollback last migration
```

### Other Commands

```bash
pnpm build              # Production build (all frontends)
pnpm lint               # Lint all frontends
pnpm typecheck          # Type-check all frontends
pnpm format             # Prettier format entire repo
```

## 📁 Folder Structure

### User Web (`apps/user-web/`)

```
src/
├── components/
│   ├── home/            # Landing page sections (Hero, FAQ, Testimonials, CTA)
│   ├── venue/           # Venue detail components
│   ├── booking/         # Booking flow components
│   ├── shared/          # AppNavbar, shared layout
│   └── deepResearch/    # AI research UI
├── pages/               # Route pages (lazy-loaded)
│   ├── Landing.tsx      # Home page with 12 sections
│   ├── Search.tsx       # Venue search + filtering
│   ├── VenueDetails.tsx # Individual venue page
│   ├── MyBookings.tsx   # Booking management with tabs
│   ├── Profile.tsx      # User profile with Avatar/Badge
│   ├── NotFound.tsx     # Branded 404 page
│   └── ...
├── lib/                 # Hooks & utilities
│   ├── AuthContext.tsx   # Auth provider
│   ├── queryClient.ts   # TanStack Query config
│   ├── useApiError.ts   # Structured API error parsing
│   ├── useDebounce.ts   # Input debouncing
│   ├── useMediaQuery.ts # Responsive breakpoint detection
│   ├── useLocalStorage.ts # Persistent state with cross-tab sync
│   └── useLikes.ts      # Venue bookmarking
├── styles/              # Global CSS + design system import
├── routes.tsx           # React Router with lazy loading
└── utils.ts             # Date, price, text formatting utilities
```

### Shared UI Package (`packages/ui/`)

```
src/
├── components/          # Reusable components
│   ├── empty-state/     # EmptyState, ErrorState, ForbiddenState, NotFoundState
│   ├── metric-card/     # Dashboard metric cards + skeletons
│   └── ...
├── styles/
│   └── theme.css        # Design tokens + utility classes
│       ├── @theme       # CSS variables (colors, shadows, timing, glass)
│       ├── Keyframes    # 8 animation keyframes
│       └── Utilities    # glass, elevation, animate-*, hover-lift
├── Button.tsx           # 6 variants, 4 sizes, loading, icons
├── Card.tsx             # 4 variants, composition (Header/Content/Footer)
├── Skeleton.tsx         # Shimmer animation, shape variants
├── Badge.tsx            # 6 semantic variants, dot indicator
├── Avatar.tsx           # Image + fallback initials, 4 sizes
├── Tabs.tsx             # Underline + pills, count badges
├── Toast.tsx            # Context provider, 4 types, auto-dismiss
├── ErrorBoundary.tsx    # Crash recovery with branded UI
└── index.ts             # Barrel exports
```

### API Client Package (`packages/api-client/`)

```
src/
├── client.ts            # HTTP client with timeout + error codes
├── auth.ts              # Supabase token management
├── supabase.ts          # Supabase client singleton
├── types.ts             # Auto-generated TypeScript types
├── model.ts             # Shared model helpers
└── endpoints/           # Typed endpoint functions
    ├── venues.ts        # Venue CRUD + search
    ├── bookings.ts      # Booking management
    ├── payments.ts      # Stripe payment flows
    ├── owner.ts         # Owner dashboard APIs
    ├── deepResearch.ts  # AI research endpoints
    └── admin*.ts        # Admin-only endpoints
```

## 🎨 Design System

The design system uses **CSS custom properties** via Tailwind v4's `@theme` directive, ensuring consistency across all 3 apps:

| Category | Tokens |
|----------|--------|
| **Colors** | Brand primary/secondary, semantic (success/warning/danger/info), light variants |
| **Shadows** | 5 elevation levels (xs → xl) + glow, dark mode variants |
| **Glassmorphism** | Glass background, border, blur with utility classes |
| **Animations** | 8 keyframes (fade-in, slide-up, scale-in, shimmer, float, etc.) |
| **Timing** | Fast (150ms), normal (250ms), slow (350ms) + spring easing |

### Component Library

| Component | Variants | Key Features |
|-----------|----------|--------------|
| `Button` | primary, secondary, ghost, outline, danger, success | Loading spinner, icons, press feedback |
| `Card` | default, glass, bordered, elevated | Hover-lift, composition pattern |
| `Badge` | brand, success, warning, danger, info, neutral | Dot indicator |
| `Tabs` | underline, pills | Count badges, animated indicator |
| `Toast` | success, error, warning, info | Auto-dismiss, context-based |
| `ErrorBoundary` | — | Dev-mode stack traces, retry |

## 🗺️ Roadmap

- [ ] **Semantic Search** — Vector-based venue discovery with natural language queries
- [ ] **Reviews & Ratings** — User reviews with verified booking badges
- [ ] **Mobile App** — React Native companion app
- [ ] **Multi-language** — Hindi and regional language support
- [ ] **Venue Analytics** — Advanced insights for venue owners
- [ ] **AI Recommendations** — Personalized venue suggestions based on event type
- [ ] **PWA Support** — Offline-capable progressive web app
- [ ] **Calendar Sync** — Export bookings to Google Calendar / Apple Calendar

## 📄 License

MIT License — see [LICENSE](LICENSE) for details.
