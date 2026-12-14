from pydantic import BaseModel, Field, validator
from typing import Optional, List
from datetime import datetime, date

# Retreat Schemas
class RetreatBase(BaseModel):
    title: str
    slug: str
    description: Optional[str] = None
    short_description: Optional[str] = None
    category: Optional[str] = None
    location_country: Optional[str] = None
    location_city: Optional[str] = None
    location_address: Optional[str] = None
    latitude: Optional[float] = None
    longitude: Optional[float] = None
    price_min: float = 0
    price_max: float = 0
    currency: str = "USD"
    duration_days: Optional[int] = None
    capacity: Optional[int] = None
    images: List[str] = []
    amenities: List[str] = []

class RetreatCreate(RetreatBase):
    org_id: int

class RetreatUpdate(BaseModel):
    title: Optional[str] = None
    description: Optional[str] = None
    short_description: Optional[str] = None
    category: Optional[str] = None
    location_country: Optional[str] = None
    location_city: Optional[str] = None
    location_address: Optional[str] = None
    latitude: Optional[float] = None
    longitude: Optional[float] = None
    price_min: Optional[float] = None
    price_max: Optional[float] = None
    duration_days: Optional[int] = None
    capacity: Optional[int] = None
    featured: Optional[bool] = None
    published: Optional[bool] = None
    images: Optional[List[str]] = None
    amenities: Optional[List[str]] = None

class RetreatOut(RetreatBase):
    id: int
    org_id: int
    rating: float
    review_count: int
    featured: bool
    published: bool
    created_at: datetime
    updated_at: datetime
    
    class Config:
        from_attributes = True

class RetreatListOut(BaseModel):
    id: int
    title: str
    slug: str
    short_description: Optional[str] = None
    category: Optional[str] = None
    location_country: Optional[str] = None
    location_city: Optional[str] = None
    price_min: float
    price_max: float
    currency: str
    rating: float
    review_count: int
    featured: bool
    images: List[str]
    
    class Config:
        from_attributes = True

# Session Schemas
class SessionCreate(BaseModel):
    retreat_id: int
    start_date: date
    end_date: date
    price: float
    currency: str = "USD"
    capacity: Optional[int] = None
    available_spots: Optional[int] = None

class SessionOut(BaseModel):
    id: int
    retreat_id: int
    start_date: date
    end_date: date
    price: float
    currency: str
    capacity: Optional[int] = None
    available_spots: Optional[int] = None
    status: str
    
    class Config:
        from_attributes = True

# Booking Schemas
class BookingCreate(BaseModel):
    retreat_id: int
    session_id: Optional[int] = None
    guest_count: int = 1
    special_requests: Optional[str] = None
    guest_info: dict = {}

class BookingUpdate(BaseModel):
    status: Optional[str] = None
    payment_status: Optional[str] = None
    special_requests: Optional[str] = None
    guest_info: Optional[dict] = None

class BookingOut(BaseModel):
    id: int
    retreat_id: int
    session_id: Optional[int] = None
    user_id: int
    guest_count: int
    total_amount: float
    currency: str
    status: str
    payment_status: str
    payment_method: Optional[str] = None
    special_requests: Optional[str] = None
    guest_info: dict
    created_at: datetime
    updated_at: datetime
    
    class Config:
        from_attributes = True

# Review Schemas
class ReviewCreate(BaseModel):
    retreat_id: int
    booking_id: Optional[int] = None
    rating: int = Field(..., ge=1, le=5)
    title: Optional[str] = None
    comment: Optional[str] = None
    pros: List[str] = []
    cons: List[str] = []
    images: List[str] = []

class ReviewUpdate(BaseModel):
    rating: Optional[int] = Field(None, ge=1, le=5)
    title: Optional[str] = None
    comment: Optional[str] = None
    pros: Optional[List[str]] = None
    cons: Optional[List[str]] = None
    images: Optional[List[str]] = None
    status: Optional[str] = None

class ReviewOut(BaseModel):
    id: int
    retreat_id: int
    user_id: int
    booking_id: Optional[int] = None
    rating: int
    title: Optional[str] = None
    comment: Optional[str] = None
    pros: List[str]
    cons: List[str]
    images: List[str]
    verified_booking: bool
    helpful_count: int
    status: str
    created_at: datetime
    
    class Config:
        from_attributes = True

# Wishlist Schemas
class WishlistCreate(BaseModel):
    retreat_id: int

class WishlistOut(BaseModel):
    id: int
    user_id: int
    retreat_id: int
    created_at: datetime
    
    class Config:
        from_attributes = True

# Search/Filter Schemas
class RetreatSearchParams(BaseModel):
    query: Optional[str] = None
    category: Optional[str] = None
    location_country: Optional[str] = None
    location_city: Optional[str] = None
    price_min: Optional[float] = None
    price_max: Optional[float] = None
    duration_min: Optional[int] = None
    duration_max: Optional[int] = None
    rating_min: Optional[float] = None
    featured: Optional[bool] = None
    amenities: Optional[List[str]] = None
    start_date: Optional[date] = None
    end_date: Optional[date] = None
    sort_by: Optional[str] = "rating"  # rating, price_low, price_high, newest
    page: int = 1
    page_size: int = 20
