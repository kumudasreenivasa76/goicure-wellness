from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.api.deps import get_db, get_current_user
from app.models.models import Program, ProgramSession
from pydantic import BaseModel
from typing import List, Optional
from datetime import datetime

router = APIRouter(prefix="/programs", tags=["programs"])

class ProgramCreate(BaseModel):
    org_id: int
    title: str
    description: Optional[str] = None
    category: Optional[str] = None
    base_price: float = 0.0

class ProgramOut(BaseModel):
    id: int
    org_id: int
    title: str
    description: Optional[str] = None
    category: Optional[str] = None
    base_price: float
    class Config:
        from_attributes = True

@router.post("/", response_model=ProgramOut)
def create_program(data: ProgramCreate, current=Depends(get_current_user), db: Session = Depends(get_db)):
    # providers/admin only
    if current.get("role") not in ("provider","admin"):
        raise HTTPException(status_code=403, detail="Insufficient role")
    prog = Program(org_id=data.org_id, title=data.title, description=data.description, category=data.category, base_price=data.base_price)
    db.add(prog)
    db.commit()
    db.refresh(prog)
    return prog

@router.get("/", response_model=List[ProgramOut])
def list_programs(skip:int=0, limit:int=50, db: Session = Depends(get_db)):
    return db.query(Program).offset(skip).limit(limit).all()

class SessionCreate(BaseModel):
    program_id: int
    start_at: datetime
    end_at: datetime
    capacity: int | None = None

@router.post("/sessions")
def create_session(data: SessionCreate, current=Depends(get_current_user), db: Session = Depends(get_db)):
    if current.get("role") not in ("provider","admin"):
        raise HTTPException(status_code=403, detail="Insufficient role")
    s = ProgramSession(program_id=data.program_id, start_at=data.start_at, end_at=data.end_at, capacity=data.capacity)
    db.add(s)
    db.commit()
    return {"ok": True, "id": s.id}
