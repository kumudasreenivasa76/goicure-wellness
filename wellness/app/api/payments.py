from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.api.deps import get_db, get_current_user
from app.models.models import Payment
from pydantic import BaseModel
from typing import List
from decimal import Decimal

router = APIRouter(prefix="/payments", tags=["payments"])

class PaymentCreate(BaseModel):
    program_id: int
    amount: Decimal
    currency: str = "USD"

class PaymentOut(BaseModel):
    id: int
    user_id: int
    program_id: int
    amount: Decimal
    currency: str
    status: str
    class Config:
        from_attributes = True

@router.post("/", response_model=PaymentOut)
def create_payment(data: PaymentCreate, current=Depends(get_current_user), db: Session = Depends(get_db)):
    payment = Payment(
        user_id=int(current["sub"]),
        program_id=data.program_id,
        amount=data.amount,
        currency=data.currency,
        status="pending"
    )
    db.add(payment)
    db.commit()
    db.refresh(payment)
    return payment

@router.get("/", response_model=List[PaymentOut])
def list_payments(current=Depends(get_current_user), db: Session = Depends(get_db)):
    return db.query(Payment).filter(Payment.user_id == int(current["sub"])).all()

@router.get("/{payment_id}", response_model=PaymentOut)
def get_payment(payment_id: int, current=Depends(get_current_user), db: Session = Depends(get_db)):
    payment = db.query(Payment).filter(Payment.id == payment_id).first()
    if not payment:
        raise HTTPException(status_code=404, detail="Payment not found")
    
    if payment.user_id != int(current["sub"]) and current.get("role") not in ("provider", "admin"):
        raise HTTPException(status_code=403, detail="Access denied")
    
    return payment

@router.patch("/{payment_id}/status")
def update_payment_status(payment_id: int, status: str, current=Depends(get_current_user), db: Session = Depends(get_db)):
    if current.get("role") not in ("provider", "admin"):
        raise HTTPException(status_code=403, detail="Insufficient permissions")
    
    payment = db.query(Payment).filter(Payment.id == payment_id).first()
    if not payment:
        raise HTTPException(status_code=404, detail="Payment not found")
    
    payment.status = status
    db.commit()
    return {"ok": True, "status": status}
