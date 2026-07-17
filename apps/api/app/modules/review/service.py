import logging
from uuid import UUID

from fastapi import HTTPException, status
from sqlalchemy import func as sa_func
from sqlalchemy.orm import Session

from app.modules.review.models import Review
from app.modules.review.schemas import (
    ReviewCreateIn,
    ReviewOut,
    ReviewAuthor,
    VenueReviewSummary,
)
from app.modules.booking.models import Booking, BookingStatus
from app.modules.profile.models import Profile

logger = logging.getLogger(__name__)


def _to_out(review: Review, profile: Profile | None = None) -> ReviewOut:
    author = None
    if profile:
        author = ReviewAuthor(id=profile.id, full_name=profile.full_name)
    elif review.user:
        author = ReviewAuthor(id=review.user.id, full_name=review.user.full_name)
    return ReviewOut(
        id=review.id,
        venue_id=review.venue_id,
        user_id=review.user_id,
        booking_id=review.booking_id,
        rating=review.rating,
        cleanliness=review.cleanliness,
        accuracy=review.accuracy,
        value_rating=review.value_rating,
        location_rating=review.location_rating,
        communication=review.communication,
        checkin=review.checkin,
        comment=review.comment,
        owner_reply=review.owner_reply,
        owner_replied_at=review.owner_replied_at,
        created_at=review.created_at,
        author=author,
    )


def create_review(db: Session, user_id: UUID, data: ReviewCreateIn) -> ReviewOut:
    """Create a review for a completed booking. Only the booking user can review."""
    # Verify booking exists and belongs to the user
    booking = db.query(Booking).filter(Booking.id == data.booking_id).first()
    if not booking:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Booking not found")
    if booking.user_id != user_id:
        raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="You can only review your own bookings")
    if booking.status != BookingStatus.completed:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="You can only review completed bookings",
        )

    # Check for duplicate review
    existing = (
        db.query(Review)
        .filter(Review.booking_id == data.booking_id, Review.deleted_at.is_(None))
        .first()
    )
    if existing:
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="You have already reviewed this booking",
        )

    review = Review(
        venue_id=booking.venue_id,
        user_id=user_id,
        booking_id=data.booking_id,
        rating=data.rating,
        cleanliness=data.cleanliness,
        accuracy=data.accuracy,
        value_rating=data.value_rating,
        location_rating=data.location_rating,
        communication=data.communication,
        checkin=data.checkin,
        comment=data.comment,
    )
    db.add(review)
    db.flush()
    db.refresh(review)

    profile = db.query(Profile).filter(Profile.id == user_id).first()
    logger.info("Review %s created for venue %s by user %s", review.id, review.venue_id, user_id)
    return _to_out(review, profile)


def get_venue_reviews(db: Session, venue_id: UUID) -> VenueReviewSummary:
    """Get all reviews and aggregate stats for a venue."""
    reviews = (
        db.query(Review)
        .filter(Review.venue_id == venue_id, Review.deleted_at.is_(None))
        .order_by(Review.created_at.desc())
        .all()
    )

    if not reviews:
        return VenueReviewSummary()

    # Fetch all authors in one query
    user_ids = list({r.user_id for r in reviews})
    profiles = db.query(Profile).filter(Profile.id.in_(user_ids)).all()
    profile_map = {p.id: p for p in profiles}

    # Build aggregate stats
    total = len(reviews)
    avg_rating = sum(r.rating for r in reviews) / total
    avg_cleanliness = sum(r.cleanliness for r in reviews) / total
    avg_accuracy = sum(r.accuracy for r in reviews) / total
    avg_value = sum(r.value_rating for r in reviews) / total
    avg_location = sum(r.location_rating for r in reviews) / total
    avg_communication = sum(r.communication for r in reviews) / total
    avg_checkin = sum(r.checkin for r in reviews) / total

    return VenueReviewSummary(
        average_rating=round(avg_rating, 2),
        total_reviews=total,
        avg_cleanliness=round(avg_cleanliness, 2),
        avg_accuracy=round(avg_accuracy, 2),
        avg_value=round(avg_value, 2),
        avg_location=round(avg_location, 2),
        avg_communication=round(avg_communication, 2),
        avg_checkin=round(avg_checkin, 2),
        reviews=[_to_out(r, profile_map.get(r.user_id)) for r in reviews],
    )


def owner_reply(db: Session, owner_id: UUID, review_id: UUID, reply_text: str) -> ReviewOut:
    """Allow a venue owner to reply to a review on their venue."""
    review = (
        db.query(Review)
        .filter(Review.id == review_id, Review.deleted_at.is_(None))
        .first()
    )
    if not review:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Review not found")

    # Verify ownership through venue
    from app.modules.venue.models import Venue
    venue = db.query(Venue).filter(Venue.id == review.venue_id).first()
    if not venue or venue.owner_id != owner_id:
        raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Only the venue owner can reply")

    review.owner_reply = reply_text
    review.owner_replied_at = sa_func.now()
    db.flush()
    db.refresh(review)
    return _to_out(review)


def delete_review(db: Session, user_id: UUID, review_id: UUID) -> None:
    """Soft-delete a review (only the reviewer can delete)."""
    review = (
        db.query(Review)
        .filter(Review.id == review_id, Review.deleted_at.is_(None))
        .first()
    )
    if not review:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Review not found")
    if review.user_id != user_id:
        raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="You can only delete your own reviews")

    review.deleted_at = sa_func.now()
    db.flush()
    logger.info("Review %s soft-deleted by user %s", review_id, user_id)
