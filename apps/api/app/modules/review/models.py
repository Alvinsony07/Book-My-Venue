import enum
import uuid
from datetime import datetime

from sqlalchemy import (
    CheckConstraint,
    DateTime,
    ForeignKey,
    Integer,
    Text,
    Numeric,
    func,
)
from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy.orm import Mapped, mapped_column, relationship

from typing import TYPE_CHECKING
from app.core.database import Base

if TYPE_CHECKING:
    from app.modules.profile.models import Profile
    from app.modules.venue.models import Venue
    from app.modules.booking.models import Booking


class Review(Base):
    """A verified review left by a user after a completed booking."""
    __tablename__ = "reviews"

    __table_args__ = (
        CheckConstraint("rating >= 1 AND rating <= 5", name="ck_reviews_rating_range"),
        CheckConstraint(
            "cleanliness >= 1 AND cleanliness <= 5",
            name="ck_reviews_cleanliness_range",
        ),
        CheckConstraint(
            "accuracy >= 1 AND accuracy <= 5",
            name="ck_reviews_accuracy_range",
        ),
        CheckConstraint(
            "value_rating >= 1 AND value_rating <= 5",
            name="ck_reviews_value_range",
        ),
        CheckConstraint(
            "location_rating >= 1 AND location_rating <= 5",
            name="ck_reviews_location_range",
        ),
        CheckConstraint(
            "communication >= 1 AND communication <= 5",
            name="ck_reviews_communication_range",
        ),
        CheckConstraint(
            "checkin >= 1 AND checkin <= 5",
            name="ck_reviews_checkin_range",
        ),
    )

    id: Mapped[uuid.UUID] = mapped_column(
        UUID(as_uuid=True), primary_key=True, default=uuid.uuid4
    )
    venue_id: Mapped[uuid.UUID] = mapped_column(
        UUID(as_uuid=True), ForeignKey("venues.id"), nullable=False
    )
    user_id: Mapped[uuid.UUID] = mapped_column(
        UUID(as_uuid=True), ForeignKey("profiles.id"), nullable=False
    )
    booking_id: Mapped[uuid.UUID] = mapped_column(
        UUID(as_uuid=True), ForeignKey("bookings.id"), nullable=False, unique=True
    )

    # Overall rating (1-5)
    rating: Mapped[int] = mapped_column(Integer, nullable=False)

    # Category ratings (1-5 each)
    cleanliness: Mapped[int] = mapped_column(Integer, nullable=False, default=5)
    accuracy: Mapped[int] = mapped_column(Integer, nullable=False, default=5)
    value_rating: Mapped[int] = mapped_column(Integer, nullable=False, default=5)
    location_rating: Mapped[int] = mapped_column(Integer, nullable=False, default=5)
    communication: Mapped[int] = mapped_column(Integer, nullable=False, default=5)
    checkin: Mapped[int] = mapped_column(Integer, nullable=False, default=5)

    # Optional review text
    comment: Mapped[str | None] = mapped_column(Text, nullable=True)

    # Owner reply
    owner_reply: Mapped[str | None] = mapped_column(Text, nullable=True)
    owner_replied_at: Mapped[datetime | None] = mapped_column(
        DateTime(timezone=True), nullable=True
    )

    created_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True), nullable=False, server_default=func.now()
    )
    deleted_at: Mapped[datetime | None] = mapped_column(
        DateTime(timezone=True), nullable=True
    )

    # Relationships
    user: Mapped["Profile"] = relationship(foreign_keys=[user_id])
    venue: Mapped["Venue"] = relationship(foreign_keys=[venue_id])
    booking: Mapped["Booking"] = relationship(foreign_keys=[booking_id])
