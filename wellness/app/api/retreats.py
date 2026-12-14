from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session
from sqlalchemy import or_, and_
from app.api.deps import get_db, get_current_user
from app.models.retreat_models import Retreat, RetreatSession, Booking, Review, Wishlist
from app.schemas.retreats import (
    RetreatCreate, RetreatUpdate, RetreatOut, RetreatListOut,
    SessionCreate, SessionOut,
    BookingCreate, BookingUpdate, BookingOut,
    ReviewCreate, ReviewUpdate, ReviewOut,
    WishlistCreate, WishlistOut,
    RetreatSearchParams
)
from typing import List, Optional
from datetime import datetime

router = APIRouter(prefix="/retreats", tags=["retreats"])

# Retreat Endpoints
@router.post("/", response_model=RetreatOut)
def create_retreat(
    data: RetreatCreate,
    current=Depends(get_current_user),
    db: Session = Depends(get_db)
):
    if current.get("role") not in ("provider", "admin"):
        raise HTTPException(status_code=403, detail="Insufficient permissions")
    
    retreat = Retreat(**data.dict())
    db.add(retreat)
    db.commit()
    db.refresh(retreat)
    return retreat

@router.get("/", response_model=List[RetreatListOut])
def list_retreats(
    skip: int = 0,
    limit: int = 20,
    category: Optional[str] = None,
    location_country: Optional[str] = None,
    featured: Optional[bool] = None,
    published: Optional[bool] = True,
    db: Session = Depends(get_db)
):
    query = db.query(Retreat)
    
    if category:
        query = query.filter(Retreat.category == category)
    if location_country:
        query = query.filter(Retreat.location_country == location_country)
    if featured is not None:
        query = query.filter(Retreat.featured == featured)
    if published is not None:
        query = query.filter(Retreat.published == published)
    
    return query.order_by(Retreat.rating.desc()).offset(skip).limit(limit).all()

@router.get("/search", response_model=List[RetreatListOut])
def search_retreats(
    query: Optional[str] = None,
    category: Optional[str] = None,
    location_country: Optional[str] = None,
    location_city: Optional[str] = None,
    price_min: Optional[float] = None,
    price_max: Optional[float] = None,
    duration_min: Optional[int] = None,
    duration_max: Optional[int] = None,
    rating_min: Optional[float] = None,
    featured: Optional[bool] = None,
    sort_by: str = "rating",
    skip: int = 0,
    limit: int = 20,
    db: Session = Depends(get_db)
):
    q = db.query(Retreat).filter(Retreat.published == True)
    
    if query:
        search_filter = or_(
            Retreat.title.ilike(f"%{query}%"),
            Retreat.description.ilike(f"%{query}%"),
            Retreat.short_description.ilike(f"%{query}%")
        )
        q = q.filter(search_filter)
    
    if category:
        q = q.filter(Retreat.category == category)
    if location_country:
        q = q.filter(Retreat.location_country == location_country)
    if location_city:
        q = q.filter(Retreat.location_city == location_city)
    if price_min:
        q = q.filter(Retreat.price_min >= price_min)
    if price_max:
        q = q.filter(Retreat.price_max <= price_max)
    if duration_min:
        q = q.filter(Retreat.duration_days >= duration_min)
    if duration_max:
        q = q.filter(Retreat.duration_days <= duration_max)
    if rating_min:
        q = q.filter(Retreat.rating >= rating_min)
    if featured is not None:
        q = q.filter(Retreat.featured == featured)
    
    # Sorting
    if sort_by == "price_low":
        q = q.order_by(Retreat.price_min.asc())
    elif sort_by == "price_high":
        q = q.order_by(Retreat.price_max.desc())
    elif sort_by == "newest":
        q = q.order_by(Retreat.created_at.desc())
    else:  # default to rating
        q = q.order_by(Retreat.rating.desc())
    
    return q.offset(skip).limit(limit).all()

@router.get("/{retreat_id}", response_model=RetreatOut)
def get_retreat(retreat_id: int, db: Session = Depends(get_db)):
    retreat = db.query(Retreat).filter(Retreat.id == retreat_id).first()
    if not retreat:
        raise HTTPException(status_code=404, detail="Retreat not found")
    return retreat

@router.get("/slug/{slug}", response_model=RetreatOut)
def get_retreat_by_slug(slug: str, db: Session = Depends(get_db)):
    retreat = db.query(Retreat).filter(Retreat.slug == slug).first()
    if not retreat:
        raise HTTPException(status_code=404, detail="Retreat not found")
    return retreat

@router.patch("/{retreat_id}", response_model=RetreatOut)
def update_retreat(
    retreat_id: int,
    data: RetreatUpdate,
    current=Depends(get_current_user),
    db: Session = Depends(get_db)
):
    if current.get("role") not in ("provider", "admin"):
        raise HTTPException(status_code=403, detail="Insufficient permissions")
    
    retreat = db.query(Retreat).filter(Retreat.id == retreat_id).first()
    if not retreat:
        raise HTTPException(status_code=404, detail="Retreat not found")
    
    for key, value in data.dict(exclude_unset=True).items():
        setattr(retreat, key, value)
    
    db.commit()
    db.refresh(retreat)
    return retreat

@router.delete("/{retreat_id}")
def delete_retreat(
    retreat_id: int,
    current=Depends(get_current_user),
    db: Session = Depends(get_db)
):
    if current.get("role") not in ("provider", "admin"):
        raise HTTPException(status_code=403, detail="Insufficient permissions")
    
    retreat = db.query(Retreat).filter(Retreat.id == retreat_id).first()
    if not retreat:
        raise HTTPException(status_code=404, detail="Retreat not found")
    
    db.delete(retreat)
    db.commit()
    return {"ok": True}

# Session Endpoints
@router.post("/sessions", response_model=SessionOut)
def create_session(
    data: SessionCreate,
    current=Depends(get_current_user),
    db: Session = Depends(get_db)
):
    if current.get("role") not in ("provider", "admin"):
        raise HTTPException(status_code=403, detail="Insufficient permissions")
    
    session = RetreatSession(**data.dict())
    if session.available_spots is None:
        session.available_spots = session.capacity
    
    db.add(session)
    db.commit()
    db.refresh(session)
    return session

@router.get("/{retreat_id}/sessions", response_model=List[SessionOut])
def list_retreat_sessions(retreat_id: int, db: Session = Depends(get_db)):
    return db.query(RetreatSession).filter(
        RetreatSession.retreat_id == retreat_id,
        RetreatSession.status == "active"
    ).all()

# Booking Endpoints
@router.post("/bookings", response_model=BookingOut)
def create_booking(
    data: BookingCreate,
    current=Depends(get_current_user),
    db: Session = Depends(get_db)
):
    retreat = db.query(Retreat).filter(Retreat.id == data.retreat_id).first()
    if not retreat:
        raise HTTPException(status_code=404, detail="Retreat not found")
    
    # Calculate total amount
    if data.session_id:
        session = db.query(RetreatSession).filter(RetreatSession.id == data.session_id).first()
        if not session:
            raise HTTPException(status_code=404, detail="Session not found")
        total_amount = session.price * data.guest_count
        currency = session.currency
    else:
        total_amount = retreat.price_min * data.guest_count
        currency = retreat.currency
    
    booking = Booking(
        retreat_id=data.retreat_id,
        session_id=data.session_id,
        user_id=int(current["sub"]),
        guest_count=data.guest_count,
        total_amount=total_amount,
        currency=currency,
        special_requests=data.special_requests,
        guest_info=data.guest_info
    )
    
    db.add(booking)
    db.commit()
    db.refresh(booking)
    return booking

@router.get("/bookings", response_model=List[BookingOut])
def list_user_bookings(
    current=Depends(get_current_user),
    db: Session = Depends(get_db)
):
    return db.query(Booking).filter(Booking.user_id == int(current["sub"])).all()

@router.get("/bookings/{booking_id}", response_model=BookingOut)
def get_booking(
    booking_id: int,
    current=Depends(get_current_user),
    db: Session = Depends(get_db)
):
    booking = db.query(Booking).filter(Booking.id == booking_id).first()
    if not booking:
        raise HTTPException(status_code=404, detail="Booking not found")
    
    if booking.user_id != int(current["sub"]) and current.get("role") not in ("provider", "admin"):
        raise HTTPException(status_code=403, detail="Insufficient permissions")
    
    return booking

@router.patch("/bookings/{booking_id}", response_model=BookingOut)
def update_booking(
    booking_id: int,
    data: BookingUpdate,
    current=Depends(get_current_user),
    db: Session = Depends(get_db)
):
    booking = db.query(Booking).filter(Booking.id == booking_id).first()
    if not booking:
        raise HTTPException(status_code=404, detail="Booking not found")
    
    if booking.user_id != int(current["sub"]) and current.get("role") not in ("provider", "admin"):
        raise HTTPException(status_code=403, detail="Insufficient permissions")
    
    for key, value in data.dict(exclude_unset=True).items():
        setattr(booking, key, value)
    
    db.commit()
    db.refresh(booking)
    return booking

# Review Endpoints
@router.post("/reviews", response_model=ReviewOut)
def create_review(
    data: ReviewCreate,
    current=Depends(get_current_user),
    db: Session = Depends(get_db)
):
    # Check if user has booking for this retreat
    verified = False
    if data.booking_id:
        booking = db.query(Booking).filter(
            Booking.id == data.booking_id,
            Booking.user_id == int(current["sub"]),
            Booking.retreat_id == data.retreat_id
        ).first()
        verified = booking is not None
    
    review = Review(
        retreat_id=data.retreat_id,
        user_id=int(current["sub"]),
        booking_id=data.booking_id,
        rating=data.rating,
        title=data.title,
        comment=data.comment,
        pros=data.pros,
        cons=data.cons,
        images=data.images,
        verified_booking=verified
    )
    
    db.add(review)
    db.commit()
    db.refresh(review)
    return review

@router.get("/{retreat_id}/reviews", response_model=List[ReviewOut])
def list_retreat_reviews(
    retreat_id: int,
    skip: int = 0,
    limit: int = 20,
    db: Session = Depends(get_db)
):
    return db.query(Review).filter(
        Review.retreat_id == retreat_id,
        Review.status == "approved"
    ).order_by(Review.created_at.desc()).offset(skip).limit(limit).all()

# Wishlist Endpoints
@router.post("/wishlist", response_model=WishlistOut)
def add_to_wishlist(
    data: WishlistCreate,
    current=Depends(get_current_user),
    db: Session = Depends(get_db)
):
    # Check if already in wishlist
    existing = db.query(Wishlist).filter(
        Wishlist.user_id == int(current["sub"]),
        Wishlist.retreat_id == data.retreat_id
    ).first()
    
    if existing:
        return existing
    
    wishlist = Wishlist(
        user_id=int(current["sub"]),
        retreat_id=data.retreat_id
    )
    
    db.add(wishlist)
    db.commit()
    db.refresh(wishlist)
    return wishlist

@router.get("/wishlist", response_model=List[WishlistOut])
def list_wishlist(
    current=Depends(get_current_user),
    db: Session = Depends(get_db)
):
    return db.query(Wishlist).filter(Wishlist.user_id == int(current["sub"])).all()

@router.delete("/wishlist/{retreat_id}")
def remove_from_wishlist(
    retreat_id: int,
    current=Depends(get_current_user),
    db: Session = Depends(get_db)
):
    wishlist = db.query(Wishlist).filter(
        Wishlist.user_id == int(current["sub"]),
        Wishlist.retreat_id == retreat_id
    ).first()
    
    if not wishlist:
        raise HTTPException(status_code=404, detail="Item not in wishlist")
    
    db.delete(wishlist)
    db.commit()
    return {"ok": True}
