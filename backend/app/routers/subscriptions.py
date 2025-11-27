from fastapi import APIRouter, Depends
from pydantic import BaseModel

router = APIRouter(prefix="/subscriptions", tags=["subscriptions"])

class SubscriptionRequest(BaseModel):
    creator_id: int
    tier_id: int
    payment_method_id: str

@router.post("")
def subscribe(request: SubscriptionRequest):
    # TODO: Implement subscription logic
    return {"message": "Subscribed (stub)"}
