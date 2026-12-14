from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from app.api.deps import get_db
from app.schemas.auth import Token, LoginRequest
from app.core.config import settings
from app.core.security import create_access_token
from app.services.auth_service import verify_password, hash_password
from app.models.models import User

router = APIRouter(prefix="/auth", tags=["auth"])

@router.post("/login", response_model=Token)
def login(data: LoginRequest, db: Session = Depends(get_db)):
    user = db.query(User).filter(User.email == data.email).first()
    if not user or not verify_password(data.password, user.hashed_password):
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Invalid credentials")
    token = create_access_token({"sub": str(user.id), "role": user.role.value}, settings.SECRET_KEY, settings.ACCESS_TOKEN_EXPIRE_MINUTES)
    return {"access_token": token}

@router.post("/register", response_model=Token)
def register(data: LoginRequest, db: Session = Depends(get_db)):
    exists = db.query(User).filter(User.email == data.email).first()
    if exists:
        raise HTTPException(status_code=400, detail="Email already registered")
    user = User(email=data.email, hashed_password=hash_password(data.password), role="patient")
    db.add(user)
    db.commit()
    db.refresh(user)
    token = create_access_token({"sub": str(user.id), "role": user.role.value}, settings.SECRET_KEY, settings.ACCESS_TOKEN_EXPIRE_MINUTES)
    return {"access_token": token}
