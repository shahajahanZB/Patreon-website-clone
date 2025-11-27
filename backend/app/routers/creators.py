from fastapi import APIRouter, Depends
from pydantic import BaseModel

router = APIRouter(prefix="/creators", tags=["creators"])

class CreatorProfile(BaseModel):
    display_name: str
    tagline: str
    description: str
    category: str

@router.post("")
def create_creator(profile: CreatorProfile):
    # TODO: Implement creator profile creation
    return {"message": "Creator profile created (stub)"}

@router.get("")
def list_creators():
    # TODO: Implement creator listing
    return [{"display_name": "John Doe", "tagline": "Digital Artist", "description": "Art.", "category": "Art"}]
