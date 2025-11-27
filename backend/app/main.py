from fastapi import FastAPI
from app.routers import auth, creators, subscriptions, payments

app = FastAPI()

app.include_router(auth.router)
app.include_router(creators.router)
app.include_router(subscriptions.router)
app.include_router(payments.router)

@app.get('/')
def root():
    return {"message": "Welcome to Patreon Clone API"}
