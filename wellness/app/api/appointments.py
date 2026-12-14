from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from datetime import datetime
from app.api.deps import get_db, get_current_user
from app.models.models import Appointment
from pydantic import BaseModel
from typing import Optional, List

router = APIRouter(prefix="/appointments", tags=["appointments"])

class AppointmentCreate(BaseModel):
    program_id: Optional[int] = None
    start_at: datetime
    end_at: datetime
    notes: Optional[str] = None

class AppointmentOut(BaseModel):
    id: int
    program_id: Optional[int] = None
    user_id: int
    start_at: datetime
    end_at: datetime
    notes: Optional[str] = None
    class Config:
        from_attributes = True

@router.post("/", response_model=AppointmentOut)
def create_appointment(data: AppointmentCreate, current=Depends(get_current_user), db: Session = Depends(get_db)):
    appointment = Appointment(
        program_id=data.program_id,
        user_id=int(current["sub"]),
        start_at=data.start_at,
        end_at=data.end_at,
        notes=data.notes
    )
    db.add(appointment)
    db.commit()
    db.refresh(appointment)
    return appointment

@router.get("/", response_model=List[AppointmentOut])
def list_appointments(current=Depends(get_current_user), db: Session = Depends(get_db)):
    return db.query(Appointment).filter(Appointment.user_id == int(current["sub"])).all()

@router.get("/{appointment_id}", response_model=AppointmentOut)
def get_appointment(appointment_id: int, current=Depends(get_current_user), db: Session = Depends(get_db)):
    appt = db.query(Appointment).filter(Appointment.id == appointment_id).first()
    if not appt:
        raise HTTPException(status_code=404, detail="Appointment not found")
    
    if appt.user_id != int(current["sub"]) and current.get("role") not in ("provider", "admin"):
        raise HTTPException(status_code=403, detail="Access denied")
    
    return appt

@router.delete("/{appointment_id}")
def cancel_appointment(appointment_id: int, current=Depends(get_current_user), db: Session = Depends(get_db)):
    appt = db.query(Appointment).filter(Appointment.id == appointment_id).first()
    if not appt:
        raise HTTPException(status_code=404, detail="Appointment not found")
    
    if appt.user_id != int(current["sub"]) and current.get("role") not in ("provider", "admin"):
        raise HTTPException(status_code=403, detail="Access denied")
    
    db.delete(appt)
    db.commit()
    return {"ok": True}
