from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.api.deps import get_db, get_current_user
from app.models.models import Organization, Membership
from pydantic import BaseModel
from typing import Optional, List

router = APIRouter(prefix="/organizations", tags=["organizations"])

class OrgCreate(BaseModel):
    name: str
    type: str
    country: Optional[str] = None

class OrgOut(BaseModel):
    id: int
    name: str
    type: str
    country: Optional[str] = None
    class Config:
        from_attributes = True

@router.post("/", response_model=OrgOut)
def create_organization(data: OrgCreate, current=Depends(get_current_user), db: Session = Depends(get_db)):
    if current.get("role") not in ("provider", "admin"):
        raise HTTPException(status_code=403, detail="Insufficient permissions")
    
    org = Organization(name=data.name, type=data.type, country=data.country)
    db.add(org)
    db.commit()
    db.refresh(org)
    
    # Create membership for creator as owner
    membership = Membership(user_id=int(current["sub"]), org_id=org.id, role="owner")
    db.add(membership)
    db.commit()
    
    return org

@router.get("/", response_model=List[OrgOut])
def list_organizations(skip: int = 0, limit: int = 50, db: Session = Depends(get_db)):
    return db.query(Organization).offset(skip).limit(limit).all()

@router.get("/{org_id}", response_model=OrgOut)
def get_organization(org_id: int, db: Session = Depends(get_db)):
    org = db.query(Organization).filter(Organization.id == org_id).first()
    if not org:
        raise HTTPException(status_code=404, detail="Organization not found")
    return org

class MembershipCreate(BaseModel):
    user_id: int
    role: str

@router.post("/{org_id}/members")
def add_member(org_id: int, data: MembershipCreate, current=Depends(get_current_user), db: Session = Depends(get_db)):
    # Check if current user is owner/admin of org
    membership = db.query(Membership).filter(
        Membership.org_id == org_id,
        Membership.user_id == int(current["sub"]),
        Membership.role.in_(["owner", "admin"])
    ).first()
    
    if not membership and current.get("role") != "admin":
        raise HTTPException(status_code=403, detail="Insufficient permissions")
    
    new_member = Membership(user_id=data.user_id, org_id=org_id, role=data.role)
    db.add(new_member)
    db.commit()
    return {"ok": True}
