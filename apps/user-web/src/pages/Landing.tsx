import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { createClient, venueEndpoints } from '@bookmyown/api-client'

import { HomeNavbar } from '../components/home/HomeNavbar'
import { HeroFull } from '../components/home/HeroSearch'
import { CategorySection } from '../components/home/CategorySection'
import { TrendingVenuesSection } from '../components/home/TrendingVenuesSection'
import { TrustStrip } from '../components/home/TrustStrip'
import { HomeFooter } from '../components/home/HomeFooter'
import {
  ProgrammeMetrics,
  WhyBookMyOwn,
  DeepResearchSection,
  IntelligentPlatform,
} from '../components/home/HomeLandingSections'
import {
  HowItWorks,
  Testimonials,
  FaqSection,
  CtaSection,
} from '../components/home/NewLandingSections'

export default function Landing() {
  const navigate = useNavigate()
  const [q, setQ] = useState('')
  const [city, setCity] = useState('')

  const { data: trendingData, isLoading: trendingLoading } = useQuery({
    queryKey: ['venues', 'trending'],
    queryFn: () => venueEndpoints(createClient()).hybrid_search({ page: 1, page_size: 8 }),
    staleTime: 5 * 60 * 1000,
  })
  const trendingVenues = trendingData?.items ?? []

  function buildSearchUrl(
    overrides: Partial<{ q: string; city: string; venue_type: string }> = {}
  ) {
    const next: Record<string, string> = {}
    const mq = overrides.q ?? q
    const mcity = overrides.city ?? city
    if (mq) next.q = mq
    if (mcity) next.city = mcity
    if (overrides.venue_type) next.venue_type = overrides.venue_type
    return `/venues?${new URLSearchParams(next).toString()}`
  }

  function handleSearchSubmit(e: React.FormEvent) {
    e.preventDefault()
    navigate(buildSearchUrl())
  }

  function handleCategoryClick(type: string) {
    navigate(`/venues?venue_type=${encodeURIComponent(type)}`)
  }

  function handleViewAll() {
    navigate('/venues')
  }

  return (
    <div className="min-h-screen bg-white dark:bg-ink-950" id="main-content">
      <HomeNavbar />

      <HeroFull
        q={q}
        city={city}
        venueType=""
        hasFilters={false}
        onQChange={setQ}
        onCityChange={setCity}
        onSubmit={handleSearchSubmit}
        onCategoryClick={handleCategoryClick}
        onClearFilters={() => {
          setQ('')
          setCity('')
        }}
      />

      <CategorySection onCategoryClick={handleCategoryClick} />
      <ProgrammeMetrics />
      <WhyBookMyOwn />
      <HowItWorks />
      <TrendingVenuesSection
        venues={trendingVenues}
        loading={trendingLoading}
        onVenueClick={(id) => navigate(`/venues/${id}`)}
        onViewAll={handleViewAll}
      />
      <Testimonials />
      <DeepResearchSection />
      <IntelligentPlatform />
      <FaqSection />
      <CtaSection />
      <TrustStrip />
      <HomeFooter />
    </div>
  )
}
