import { createClient } from '../client'

export interface ReviewAuthor {
  id: string
  full_name: string | null
}

export interface ReviewOut {
  id: string
  venue_id: string
  user_id: string
  booking_id: string
  rating: number
  cleanliness: number
  accuracy: number
  value_rating: number
  location_rating: number
  communication: number
  checkin: number
  comment: string | null
  owner_reply: string | null
  owner_replied_at: string | null
  created_at: string
  author: ReviewAuthor | null
}

export interface VenueReviewSummary {
  average_rating: number | null
  total_reviews: number
  avg_cleanliness: number | null
  avg_accuracy: number | null
  avg_value: number | null
  avg_location: number | null
  avg_communication: number | null
  avg_checkin: number | null
  reviews: ReviewOut[]
}

export interface ReviewCreateBody {
  booking_id: string
  rating: number
  cleanliness?: number
  accuracy?: number
  value_rating?: number
  location_rating?: number
  communication?: number
  checkin?: number
  comment?: string | null
}

export const reviewEndpoints = (client: ReturnType<typeof createClient>) => ({
  getVenueReviews: (venueId: string) =>
    client.get<VenueReviewSummary>(`/api/reviews/venues/${venueId}`),

  createReview: (body: ReviewCreateBody) =>
    client.post<ReviewOut>('/api/reviews/', body),

  replyToReview: (reviewId: string, reply: string) =>
    client.post<ReviewOut>(`/api/reviews/${reviewId}/reply`, { reply }),

  deleteReview: (reviewId: string) =>
    client.delete<void>(`/api/reviews/${reviewId}`),
})
