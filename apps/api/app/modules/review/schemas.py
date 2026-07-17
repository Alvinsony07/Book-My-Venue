from datetime import datetime
from uuid import UUID

from pydantic import BaseModel, Field


class ReviewCreateIn(BaseModel):
    """Payload to create a review for a completed booking."""
    booking_id: UUID
    rating: int = Field(ge=1, le=5)
    cleanliness: int = Field(ge=1, le=5, default=5)
    accuracy: int = Field(ge=1, le=5, default=5)
    value_rating: int = Field(ge=1, le=5, default=5)
    location_rating: int = Field(ge=1, le=5, default=5)
    communication: int = Field(ge=1, le=5, default=5)
    checkin: int = Field(ge=1, le=5, default=5)
    comment: str | None = None


class OwnerReplyIn(BaseModel):
    """Payload for an owner to reply to a review."""
    reply: str = Field(min_length=1, max_length=2000)


class ReviewAuthor(BaseModel):
    id: UUID
    full_name: str | None = None


class ReviewOut(BaseModel):
    id: UUID
    venue_id: UUID
    user_id: UUID
    booking_id: UUID
    rating: int
    cleanliness: int
    accuracy: int
    value_rating: int
    location_rating: int
    communication: int
    checkin: int
    comment: str | None = None
    owner_reply: str | None = None
    owner_replied_at: datetime | None = None
    created_at: datetime
    author: ReviewAuthor | None = None


class VenueReviewSummary(BaseModel):
    """Aggregated review stats for a venue."""
    average_rating: float | None = None
    total_reviews: int = 0
    avg_cleanliness: float | None = None
    avg_accuracy: float | None = None
    avg_value: float | None = None
    avg_location: float | None = None
    avg_communication: float | None = None
    avg_checkin: float | None = None
    reviews: list[ReviewOut] = []
