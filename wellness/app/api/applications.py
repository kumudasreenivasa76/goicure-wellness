from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from datetime import datetime, timezone
from app.api.deps import get_db, get_current_user
from app.models.models import Application, ApplicationField
from pydantic import BaseModel
from typing import Optional, Dict, Any, List

router = APIRouter(prefix="/applications", tags=["applications"])

class AppCreate(BaseModel):
    program_id: int
    answers: Dict[str, Any] = {}

@router.post("/", response_model=dict)
def create_application(data: AppCreate, current=Depends(get_current_user), db: Session = Depends(get_db)):
    app = Application(program_id=data.program_id, applicant_id=int(current["sub"]), status="submitted",
                      answers=data.answers, created_at=datetime.now(tz=timezone.utc), updated_at=datetime.now(tz=timezone.utc))
    db.add(app)
    db.commit()
    db.refresh(app)
    return {"id": app.id, "status": app.status}

class FieldCreate(BaseModel):
    program_id: int
    key: str
    label: str
    type: str
    required: bool = False
    options: List[str] = []

@router.post("/fields")
def create_field(data: FieldCreate, current=Depends(get_current_user), db: Session = Depends(get_db)):
    if current.get("role") not in ("provider","admin"):
        raise HTTPException(status_code=403, detail="Insufficient role")
    f = ApplicationField(**data.model_dump())
    db.add(f)
    db.commit()
    return {"ok": True, "id": f.id}
