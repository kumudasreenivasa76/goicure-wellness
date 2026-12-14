from pydantic import BaseModel
from typing import Optional

class OrganizationCreate(BaseModel):
    name: str
    type: str
    country: Optional[str] = None

class OrganizationUpdate(BaseModel):
    name: Optional[str] = None
    type: Optional[str] = None
    country: Optional[str] = None

class OrganizationOut(BaseModel):
    id: int
    name: str
    type: str
    country: Optional[str] = None
    
    class Config:
        from_attributes = True
