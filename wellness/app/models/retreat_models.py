from sqlalchemy import Column, Integer, String, Boolean, DateTime, ForeignKey, JSON, Text, Float, Date, ARRAY
from sqlalchemy.orm import relationship
from app.db.base import Base
from datetime import datetime

class Retreat(Base):
    __tablename__ = "retreats"
    id = Column(Integer, primary_key=True)
    org_id = Column(Integer, ForeignKey("organizations.id"), nullable=False)
    title = Column(String(255), nullable=False)
    slug = Column(String(255), unique=True, nullable=False, index=True)
    description = Column(Text, nullable=True)
    short_description = Column(String(500), nullable=True)
    category = Column(String(100), nullable=True)  # yoga, ayurveda, detox, spa, mindfulness
    location_country = Column(String(100), nullable=True)
    location_city = Column(String(100), nullable=True)
    location_address = Column(Text, nullable=True)
    latitude = Column(Float, nullable=True)
    longitude = Column(Float, nullable=True)
    price_min = Column(Float, default=0)
    price_max = Column(Float, default=0)
    currency = Column(String(3), default="USD")
    duration_days = Column(Integer, nullable=True)
    capacity = Column(Integer, nullable=True)
    rating = Column(Float, default=0)
    review_count = Column(Integer, default=0)
    featured = Column(Boolean, default=False)
    published = Column(Boolean, default=False)
    images = Column(JSON, default=[])  # Array of image URLs
    amenities = Column(JSON, default=[])  # Array of amenity IDs or names
    meta = Column(JSON, default={})
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
    
    organization = relationship("Organization", back_populates="retreats")
    sessions = relationship("RetreatSession", back_populates="retreat")
    reviews = relationship("Review", back_populates="retreat")
    bookings = relationship("Booking", back_populates="retreat")

class RetreatSession(Base):
    __tablename__ = "retreat_sessions"
    id = Column(Integer, primary_key=True)
    retreat_id = Column(Integer, ForeignKey("retreats.id"), nullable=False)
    start_date = Column(Date, nullable=False)
    end_date = Column(Date, nullable=False)
    price = Column(Float, nullable=False)
    currency = Column(String(3), default="USD")
    capacity = Column(Integer, nullable=True)
    available_spots = Column(Integer, nullable=True)
    status = Column(String(50), default="active")  # active, full, cancelled
    created_at = Column(DateTime, default=datetime.utcnow)
    
    retreat = relationship("Retreat", back_populates="sessions")
    bookings = relationship("Booking", back_populates="session")

class Booking(Base):
    __tablename__ = "bookings"
    id = Column(Integer, primary_key=True)
    retreat_id = Column(Integer, ForeignKey("retreats.id"), nullable=False)
    session_id = Column(Integer, ForeignKey("retreat_sessions.id"), nullable=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    guest_count = Column(Integer, default=1)
    total_amount = Column(Float, nullable=False)
    currency = Column(String(3), default="USD")
    status = Column(String(50), default="pending")  # pending, confirmed, cancelled, completed
    payment_status = Column(String(50), default="unpaid")  # unpaid, partial, paid, refunded
    payment_method = Column(String(50), nullable=True)
    special_requests = Column(Text, nullable=True)
    guest_info = Column(JSON, default={})
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
    
    retreat = relationship("Retreat", back_populates="bookings")
    session = relationship("RetreatSession", back_populates="bookings")
    user = relationship("User", back_populates="bookings")
    payments = relationship("BookingPayment", back_populates="booking")

class BookingPayment(Base):
    __tablename__ = "booking_payments"
    id = Column(Integer, primary_key=True)
    booking_id = Column(Integer, ForeignKey("bookings.id"), nullable=False)
    amount = Column(Float, nullable=False)
    currency = Column(String(3), default="USD")
    payment_method = Column(String(50), nullable=True)
    payment_provider = Column(String(50), nullable=True)  # stripe, paypal, bank_transfer
    transaction_id = Column(String(255), nullable=True)
    status = Column(String(50), default="pending")  # pending, completed, failed, refunded
    # "metadata" is reserved by SQLAlchemy; the DB column keeps that name.
    metadata_ = Column("metadata", JSON, default={})
    created_at = Column(DateTime, default=datetime.utcnow)
    
    booking = relationship("Booking", back_populates="payments")

class Review(Base):
    __tablename__ = "reviews"
    id = Column(Integer, primary_key=True)
    retreat_id = Column(Integer, ForeignKey("retreats.id"), nullable=False)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    booking_id = Column(Integer, ForeignKey("bookings.id"), nullable=True)
    rating = Column(Integer, nullable=False)  # 1-5
    title = Column(String(255), nullable=True)
    comment = Column(Text, nullable=True)
    pros = Column(JSON, default=[])
    cons = Column(JSON, default=[])
    images = Column(JSON, default=[])
    verified_booking = Column(Boolean, default=False)
    helpful_count = Column(Integer, default=0)
    status = Column(String(50), default="pending")  # pending, approved, rejected
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
    
    retreat = relationship("Retreat", back_populates="reviews")
    user = relationship("User", back_populates="reviews")

class Wishlist(Base):
    __tablename__ = "wishlists"
    id = Column(Integer, primary_key=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    retreat_id = Column(Integer, ForeignKey("retreats.id"), nullable=False)
    created_at = Column(DateTime, default=datetime.utcnow)
    
    user = relationship("User", back_populates="wishlists")
    retreat = relationship("Retreat")

class Amenity(Base):
    __tablename__ = "amenities"
    id = Column(Integer, primary_key=True)
    name = Column(String(100), nullable=False, unique=True)
    category = Column(String(50), nullable=True)  # accommodation, wellness, food, activities
    icon = Column(String(50), nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow)

class RetreatAmenity(Base):
    __tablename__ = "retreat_amenities"
    id = Column(Integer, primary_key=True)
    retreat_id = Column(Integer, ForeignKey("retreats.id"), nullable=False)
    amenity_id = Column(Integer, ForeignKey("amenities.id"), nullable=False)
