from uuid import UUID

from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.core.database import get_db
from app.modules.auth.dependencies import require_auth, AuthContext
from app.modules.review import service
from app.modules.review.schemas import ReviewCreateIn, ReviewOut, VenueReviewSummary, OwnerReplyIn

router = APIRouter()


@router.post("/", response_model=ReviewOut, status_code=201)
def create_review(
    body: ReviewCreateIn,
    auth: AuthContext = Depends(require_auth),
    db: Session = Depends(get_db),
):
    """Create a review for a completed booking."""
    return service.create_review(db, auth.user_id, body)


@router.get("/venues/{venue_id}", response_model=VenueReviewSummary)
def get_venue_reviews(
    venue_id: UUID,
    db: Session = Depends(get_db),
):
    """Get all reviews and aggregate stats for a venue (public)."""
    return service.get_venue_reviews(db, venue_id)


@router.post("/{review_id}/reply", response_model=ReviewOut)
def reply_to_review(
    review_id: UUID,
    body: OwnerReplyIn,
    auth: AuthContext = Depends(require_auth),
    db: Session = Depends(get_db),
):
    """Owner replies to a review on their venue."""
    return service.owner_reply(db, auth.user_id, review_id, body.reply)


@router.delete("/{review_id}", status_code=204)
def delete_review(
    review_id: UUID,
    auth: AuthContext = Depends(require_auth),
    db: Session = Depends(get_db),
):
    """Soft-delete a review (only the reviewer can delete)."""
    service.delete_review(db, auth.user_id, review_id)
