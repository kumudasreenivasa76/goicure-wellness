from sqlalchemy import Column, Integer, String, Boolean, DateTime, ForeignKey, JSON, Text, Enum, Numeric, Float, Date
from sqlalchemy.orm import relationship
from app.db.base import Base
import enum
from datetime import datetime

class RoleEnum(str, enum.Enum):
    patient = "patient"
    provider = "provider"
    admin = "admin"

class User(Base):
    __tablename__ = "users"
    id = Column(Integer, primary_key=True)
    email = Column(String(255), unique=True, nullable=False, index=True)
    hashed_password = Column(String(255), nullable=False)
    full_name = Column(String(255), nullable=True)
    phone = Column(String(50), nullable=True)
    avatar_url = Column(String(512), nullable=True)
    role = Column(Enum(RoleEnum), nullable=False, default=RoleEnum.patient)
    is_active = Column(Boolean, default=True)
    email_verified = Column(Boolean, default=False)
    created_at = Column(DateTime, nullable=True)
    updated_at = Column(DateTime, nullable=True)
    
    bookings = relationship("Booking", back_populates="user")
    reviews = relationship("Review", back_populates="user")
    wishlists = relationship("Wishlist", back_populates="user")

class Organization(Base):
    __tablename__ = "organizations"
    id = Column(Integer, primary_key=True)
    name = Column(String(255), nullable=False, unique=True)
    type = Column(String(50), nullable=False)  # hospital | retreat | clinic | spa
    country = Column(String(100), nullable=True)
    website = Column(String(512), nullable=True)
    email = Column(String(255), nullable=True)
    phone = Column(String(50), nullable=True)
    logo_url = Column(String(512), nullable=True)
    description = Column(Text, nullable=True)
    meta = Column(JSON, default={})
    created_at = Column(DateTime, nullable=True)
    
    retreats = relationship("Retreat", back_populates="organization")

class Membership(Base):
    __tablename__ = "memberships"
    id = Column(Integer, primary_key=True)
    user_id = Column(Integer, ForeignKey("users.id"))
    org_id = Column(Integer, ForeignKey("organizations.id"))
    role = Column(String(50), nullable=False)  # owner | staff | reviewer
    user = relationship("User")
    org = relationship("Organization")

class Program(Base):
    __tablename__ = "programs"
    id = Column(Integer, primary_key=True)
    org_id = Column(Integer, ForeignKey("organizations.id"))
    title = Column(String(255), nullable=False)
    description = Column(Text, nullable=True)
    category = Column(String(100), nullable=True)  # yoga, ayurveda, surgery, etc.
    price_currency = Column(String(3), default="USD")
    base_price = Column(Numeric(12,2), default=0)
    meta = Column(JSON, default={})

class ProgramSession(Base):
    __tablename__ = "program_sessions"
    id = Column(Integer, primary_key=True)
    program_id = Column(Integer, ForeignKey("programs.id"))
    start_at = Column(DateTime, nullable=False)
    end_at = Column(DateTime, nullable=False)
    capacity = Column(Integer, nullable=True)

class Application(Base):
    __tablename__ = "applications"
    id = Column(Integer, primary_key=True)
    program_id = Column(Integer, ForeignKey("programs.id"))
    applicant_id = Column(Integer, ForeignKey("users.id"))
    status = Column(String(50), default="draft")  # draft|submitted|review|approved|rejected|waitlist
    answers = Column(JSON, default={})
    created_at = Column(DateTime)
    updated_at = Column(DateTime)

class ApplicationField(Base):
    __tablename__ = "application_fields"
    id = Column(Integer, primary_key=True)
    program_id = Column(Integer, ForeignKey("programs.id"))
    key = Column(String(100), nullable=False)
    label = Column(String(255), nullable=False)
    type = Column(String(30), nullable=False)  # text|textarea|select|date|file|checkbox
    required = Column(Boolean, default=False)
    options = Column(JSON, default=[])

class Document(Base):
    __tablename__ = "documents"
    id = Column(Integer, primary_key=True)
    user_id = Column(Integer, ForeignKey("users.id"))
    program_id = Column(Integer, ForeignKey("programs.id"), nullable=True)
    s3_key = Column(String(512), nullable=False)
    kind = Column(String(50), nullable=True)   # id_proof, medical_report, etc.
    meta = Column(JSON, default={})

class Appointment(Base):
    __tablename__ = "appointments"
    id = Column(Integer, primary_key=True)
    program_id = Column(Integer, ForeignKey("programs.id"), nullable=True)
    user_id = Column(Integer, ForeignKey("users.id"))
    start_at = Column(DateTime, nullable=False)
    end_at = Column(DateTime, nullable=False)
    notes = Column(Text, nullable=True)

class Message(Base):
    __tablename__ = "messages"
    id = Column(Integer, primary_key=True)
    sender_id = Column(Integer, ForeignKey("users.id"))
    recipient_id = Column(Integer, ForeignKey("users.id"))
    body = Column(Text, nullable=False)
    created_at = Column(DateTime)

class Payment(Base):
    __tablename__ = "payments"
    id = Column(Integer, primary_key=True)
    user_id = Column(Integer, ForeignKey("users.id"))
    program_id = Column(Integer, ForeignKey("programs.id"))
    amount = Column(Numeric(12,2), nullable=False)
    currency = Column(String(3), default="USD")
    status = Column(String(50), default="pending")

class AuditLog(Base):
    __tablename__ = "audit_logs"
    id = Column(Integer, primary_key=True)
    actor_id = Column(Integer, ForeignKey("users.id"))
    action = Column(String(100))
    entity = Column(String(50))
    entity_id = Column(Integer)
    meta = Column(JSON, default={})
    created_at = Column(DateTime)
