from fastapi import APIRouter, Depends
from pydantic import BaseModel

router = APIRouter(prefix="/payments", tags=["payments"])

class PaymentIntentRequest(BaseModel):
    amount: int
    currency: str

@router.post("/create-payment-intent")
def create_payment_intent(request: PaymentIntentRequest):
    # TODO: Integrate Stripe payment intent
    return {"client_secret": "stub_client_secret"}
