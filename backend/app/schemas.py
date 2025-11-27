from pydantic import BaseModel, EmailStr
from typing import Optional, List

class UserCreate(BaseModel):
    username: str
    email: EmailStr
    password: str
    full_name: Optional[str] = None
    role: str

class UserOut(BaseModel):
    id: int
    username: str
    email: EmailStr
    full_name: Optional[str]
    avatar_url: Optional[str]
    bio: Optional[str]
    role: str
    is_active: bool

    class Config:
        orm_mode = True

class CreatorCreate(BaseModel):
    display_name: str
    tagline: Optional[str]
    description: Optional[str]
    category: Optional[str]

class CreatorOut(BaseModel):
    id: int
    display_name: str
    tagline: Optional[str]
    description: Optional[str]
    category: Optional[str]
    total_patrons: int
    monthly_earnings: float
    is_published: bool

    class Config:
        orm_mode = True
