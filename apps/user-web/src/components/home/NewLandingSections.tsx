import { useState } from 'react'

/* ═══════════════════════════════════════════════════════════════════════════
 * 1 · How It Works — 3-step visual process
 * ═══════════════════════════════════════════════════════════════════════════ */

const STEPS = [
  {
    step: '01',
    title: 'Search & Discover',
    description: 'Browse hundreds of verified venues by location, capacity, or event type. Use our AI-powered deep research to find hidden gems.',
    icon: (
      <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
      </svg>
    ),
  },
  {
    step: '02',
    title: 'Book Instantly',
    description: 'Pick your date, review pricing, and confirm your booking in minutes. Instant confirmation for select venues — no waiting.',
    icon: (
      <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 0 1 2.25-2.25h13.5A2.25 2.25 0 0 1 21 7.5v11.25m-18 0A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75m-18 0v-7.5A2.25 2.25 0 0 1 5.25 9h13.5A2.25 2.25 0 0 1 21 11.25v7.5" />
      </svg>
    ),
  },
  {
    step: '03',
    title: 'Celebrate',
    description: 'Pay securely online, get your confirmation, and focus on what matters — making your event unforgettable.',
    icon: (
      <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12c0 1.268-.63 2.39-1.593 3.068a3.745 3.745 0 0 1-1.043 3.296 3.745 3.745 0 0 1-3.296 1.043A3.745 3.745 0 0 1 12 21c-1.268 0-2.39-.63-3.068-1.593a3.746 3.746 0 0 1-3.296-1.043 3.745 3.745 0 0 1-1.043-3.296A3.745 3.745 0 0 1 3 12c0-1.268.63-2.39 1.593-3.068a3.745 3.745 0 0 1 1.043-3.296 3.746 3.746 0 0 1 3.296-1.043A3.746 3.746 0 0 1 12 3c1.268 0 2.39.63 3.068 1.593a3.746 3.746 0 0 1 3.296 1.043 3.745 3.745 0 0 1 1.043 3.296A3.745 3.745 0 0 1 21 12Z" />
      </svg>
    ),
  },
]

export function HowItWorks() {
  return (
    <section className="py-16 sm:py-24 bg-zinc-50 dark:bg-ink-950">
      <div className="mx-auto max-w-5xl px-6">
        <div className="text-center mb-14">
          <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-brand dark:text-brand-secondary">
            Simple Process
          </p>
          <h2 className="text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl dark:text-zinc-100">
            Book your perfect venue in 3 steps
          </h2>
          <p className="mt-3 text-sm text-zinc-500 dark:text-zinc-400 max-w-lg mx-auto">
            From discovery to celebration — we've streamlined every step of the venue booking journey.
          </p>
        </div>

        <div className="grid gap-8 sm:grid-cols-3">
          {STEPS.map((s, i) => (
            <div
              key={s.step}
              className="card-enter relative rounded-2xl border border-zinc-100 bg-white p-6 dark:border-ink-800 dark:bg-ink-900"
              style={{ animationDelay: `${i * 100}ms` }}
            >
              {/* Step number */}
              <div className="mb-4 flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand/10 text-brand dark:bg-brand/20 dark:text-brand-secondary">
                  {s.icon}
                </span>
                <span className="text-xs font-bold uppercase tracking-wider text-zinc-300 dark:text-ink-700">
                  Step {s.step}
                </span>
              </div>
              <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100 mb-2">
                {s.title}
              </h3>
              <p className="text-sm leading-relaxed text-zinc-500 dark:text-zinc-400">
                {s.description}
              </p>

              {/* Connector line (not on last) */}
              {i < STEPS.length - 1 && (
                <div className="absolute -right-4 top-1/2 hidden h-px w-8 bg-zinc-200 dark:bg-ink-700 sm:block" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ═══════════════════════════════════════════════════════════════════════════
 * 2 · Testimonials — Social proof carousel
 * ═══════════════════════════════════════════════════════════════════════════ */

const TESTIMONIALS = [
  {
    name: 'Priya Sharma',
    role: 'Wedding Planner',
    quote: 'BookMyOwn saved us hours of venue hunting. The instant booking feature is a game-changer for tight timelines.',
    rating: 5,
  },
  {
    name: 'Rahul Verma',
    role: 'Corporate Events Manager',
    quote: 'We use BookMyOwn for all our corporate events. The variety of venues and transparent pricing make planning effortless.',
    rating: 5,
  },
  {
    name: 'Ananya Patel',
    role: 'Birthday Party Host',
    quote: 'Found the perfect rooftop venue for my 30th birthday. The photos matched reality — which is rare! Highly recommend.',
    rating: 5,
  },
]

function Stars({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5" aria-label={`${count} out of 5 stars`}>
      {Array.from({ length: 5 }, (_, i) => (
        <svg
          key={i}
          className={`h-4 w-4 ${i < count ? 'text-amber-400' : 'text-zinc-200 dark:text-ink-700'}`}
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  )
}

export function Testimonials() {
  return (
    <section className="py-16 sm:py-24 bg-white dark:bg-ink-950">
      <div className="mx-auto max-w-5xl px-6">
        <div className="text-center mb-14">
          <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-brand dark:text-brand-secondary">
            Testimonials
          </p>
          <h2 className="text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl dark:text-zinc-100">
            Loved by event planners everywhere
          </h2>
        </div>

        <div className="grid gap-6 sm:grid-cols-3">
          {TESTIMONIALS.map((t, i) => (
            <div
              key={t.name}
              className="card-enter rounded-2xl border border-zinc-100 bg-zinc-50 p-6 dark:border-ink-800 dark:bg-ink-900"
              style={{ animationDelay: `${i * 80}ms` }}
            >
              <Stars count={t.rating} />
              <blockquote className="mt-4 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
                "{t.quote}"
              </blockquote>
              <div className="mt-5 flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-brand/10 text-xs font-bold text-brand dark:bg-brand/20 dark:text-brand-secondary">
                  {t.name.split(' ').map(n => n[0]).join('')}
                </div>
                <div>
                  <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">{t.name}</p>
                  <p className="text-xs text-zinc-400">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ═══════════════════════════════════════════════════════════════════════════
 * 3 · FAQ Accordion
 * ═══════════════════════════════════════════════════════════════════════════ */

const FAQS = [
  {
    q: 'How does BookMyOwn verify venues?',
    a: 'Every venue goes through a multi-step verification process including document checks, on-site inspection by our team, and ongoing quality reviews based on guest feedback.',
  },
  {
    q: 'Can I cancel or reschedule my booking?',
    a: 'Yes. Each venue has a transparent cancellation policy visible before you book. Most venues offer full refunds for cancellations made 48+ hours before the event.',
  },
  {
    q: 'What payment methods are accepted?',
    a: 'We accept all major credit/debit cards, UPI, and net banking through our secure Stripe-powered payment gateway. Your payment details are never stored on our servers.',
  },
  {
    q: 'Is there a fee for using BookMyOwn?',
    a: 'Browsing and searching is completely free. A small platform fee is added at checkout to cover payment processing and our service — always shown upfront before you pay.',
  },
  {
    q: 'How do I list my venue on BookMyOwn?',
    a: 'Register as a venue owner, submit your venue details and photos, and our team will review and approve your listing within 24–48 hours. It\'s free to list.',
  },
]

function FaqItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false)

  return (
    <div className="border-b border-zinc-100 dark:border-ink-800">
      <button
        onClick={() => setOpen(!open)}
        className="flex w-full items-center justify-between py-5 text-left transition-colors hover:text-brand dark:hover:text-brand-secondary"
        aria-expanded={open}
      >
        <span className="text-sm font-medium text-zinc-900 dark:text-zinc-100 pr-4">{q}</span>
        <svg
          className={`h-5 w-5 shrink-0 text-zinc-400 transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
          fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5" />
        </svg>
      </button>
      <div
        className={`grid transition-all duration-300 ease-out ${
          open ? 'grid-rows-[1fr] opacity-100 pb-5' : 'grid-rows-[0fr] opacity-0'
        }`}
      >
        <div className="overflow-hidden">
          <p className="text-sm leading-relaxed text-zinc-500 dark:text-zinc-400 pr-8">{a}</p>
        </div>
      </div>
    </div>
  )
}

export function FaqSection() {
  return (
    <section className="py-16 sm:py-24 bg-zinc-50 dark:bg-ink-950">
      <div className="mx-auto max-w-2xl px-6">
        <div className="text-center mb-10">
          <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-brand dark:text-brand-secondary">
            FAQ
          </p>
          <h2 className="text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl dark:text-zinc-100">
            Common questions, answered
          </h2>
        </div>

        <div className="rounded-2xl border border-zinc-100 bg-white px-6 dark:border-ink-800 dark:bg-ink-900">
          {FAQS.map((faq) => (
            <FaqItem key={faq.q} q={faq.q} a={faq.a} />
          ))}
        </div>
      </div>
    </section>
  )
}

/* ═══════════════════════════════════════════════════════════════════════════
 * 4 · CTA Section — Final call-to-action
 * ═══════════════════════════════════════════════════════════════════════════ */

export function CtaSection() {
  return (
    <section className="py-16 sm:py-24 bg-white dark:bg-ink-950">
      <div className="mx-auto max-w-4xl px-6">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand to-brand-secondary p-10 sm:p-14 text-center">
          {/* Decorative circles */}
          <div className="absolute -top-12 -right-12 h-48 w-48 rounded-full bg-white/10 blur-2xl" />
          <div className="absolute -bottom-8 -left-8 h-36 w-36 rounded-full bg-white/10 blur-2xl" />

          <div className="relative z-10">
            <h2 className="text-2xl font-bold text-white sm:text-3xl lg:text-4xl">
              Ready to find your perfect venue?
            </h2>
            <p className="mt-3 text-sm text-white/80 max-w-md mx-auto">
              Join thousands of event organizers who've found their ideal space on BookMyOwn.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
              <a
                href="/venues"
                className="inline-flex items-center justify-center rounded-xl bg-white px-6 py-3 text-sm font-semibold text-brand shadow-lg transition-all hover:shadow-xl hover:-translate-y-0.5 active:scale-[0.97]"
              >
                Browse Venues
              </a>
              <a
                href="/register"
                className="inline-flex items-center justify-center rounded-xl border-2 border-white/30 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"
              >
                List Your Venue
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
