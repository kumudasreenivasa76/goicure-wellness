from pydantic import BaseModel
from typing import Optional
from decimal import Decimal

class ProgramCreate(BaseModel):
    org_id: int
    title: str
    description: Optional[str] = None
    category: Optional[str] = None
    base_price: Decimal = Decimal("0.00")

class ProgramUpdate(BaseModel):
    title: Optional[str] = None
    description: Optional[str] = None
    category: Optional[str] = None
    base_price: Optional[Decimal] = None

class ProgramOut(BaseModel):
    id: int
    org_id: int
    title: str
    description: Optional[str] = None
    category: Optional[str] = None
    base_price: Decimal
    
    class Config:
        from_attributes = True
