from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.api.deps import get_db, get_current_user
from app.models.models import Document
from pydantic import BaseModel
from typing import Optional, List

router = APIRouter(prefix="/documents", tags=["documents"])

class DocumentCreate(BaseModel):
    program_id: Optional[int] = None
    s3_key: str
    kind: Optional[str] = None

class DocumentOut(BaseModel):
    id: int
    user_id: int
    program_id: Optional[int] = None
    s3_key: str
    kind: Optional[str] = None
    class Config:
        from_attributes = True

@router.post("/", response_model=DocumentOut)
def upload_document(data: DocumentCreate, current=Depends(get_current_user), db: Session = Depends(get_db)):
    doc = Document(
        user_id=int(current["sub"]),
        program_id=data.program_id,
        s3_key=data.s3_key,
        kind=data.kind
    )
    db.add(doc)
    db.commit()
    db.refresh(doc)
    return doc

@router.get("/", response_model=List[DocumentOut])
def list_documents(current=Depends(get_current_user), db: Session = Depends(get_db)):
    return db.query(Document).filter(Document.user_id == int(current["sub"])).all()

@router.get("/{doc_id}", response_model=DocumentOut)
def get_document(doc_id: int, current=Depends(get_current_user), db: Session = Depends(get_db)):
    doc = db.query(Document).filter(Document.id == doc_id).first()
    if not doc:
        raise HTTPException(status_code=404, detail="Document not found")
    
    if doc.user_id != int(current["sub"]) and current.get("role") not in ("provider", "admin"):
        raise HTTPException(status_code=403, detail="Access denied")
    
    return doc

@router.delete("/{doc_id}")
def delete_document(doc_id: int, current=Depends(get_current_user), db: Session = Depends(get_db)):
    doc = db.query(Document).filter(Document.id == doc_id).first()
    if not doc:
        raise HTTPException(status_code=404, detail="Document not found")
    
    if doc.user_id != int(current["sub"]) and current.get("role") not in ("provider", "admin"):
        raise HTTPException(status_code=403, detail="Access denied")
    
    db.delete(doc)
    db.commit()
    return {"ok": True}
