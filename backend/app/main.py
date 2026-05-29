from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.config import settings
from app.api import listings, setup, public, leads

app = FastAPI(title="AI Emlak Satış Asistanı", version="0.1.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origin_list,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(listings.router)
app.include_router(setup.router)
app.include_router(public.router)
app.include_router(leads.router)


@app.get("/health")
def health():
    return {"status": "ok"}
