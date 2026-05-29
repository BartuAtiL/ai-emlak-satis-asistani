from pydantic import BaseModel, Field
from typing import Any
from uuid import UUID
from datetime import datetime


class ListingCreate(BaseModel):
    external_url: str | None = None
    title: str
    price: float | None = None
    currency: str = "TRY"
    city: str | None = None
    district: str | None = None
    rooms: str | None = None
    sqm: float | None = None
    property_type: str | None = None
    description: str | None = None
    status: str = "draft"


class ListingUpdate(BaseModel):
    external_url: str | None = None
    title: str | None = None
    price: float | None = None
    currency: str | None = None
    city: str | None = None
    district: str | None = None
    rooms: str | None = None
    sqm: float | None = None
    property_type: str | None = None
    description: str | None = None
    status: str | None = None


class ListingResponse(BaseModel):
    id: UUID
    agent_id: UUID
    external_url: str | None
    title: str
    price: float | None
    currency: str
    city: str | None
    district: str | None
    rooms: str | None
    sqm: float | None
    property_type: str | None
    description: str | None
    status: str
    slug: str
    created_at: datetime
    is_ready: bool = False


class SetupQuestion(BaseModel):
    id: str
    question: str
    field_hint: str | None = None


class SetupStartResponse(BaseModel):
    questions: list[SetupQuestion]
    listing_agent_id: UUID | None = None


class SetupAnswer(BaseModel):
    question_id: str
    answer: str


class SetupCompleteRequest(BaseModel):
    answers: list[SetupAnswer]
    tone: str = "professional"


class PublicAgentInfo(BaseModel):
    slug: str
    title: str
    price: float | None
    currency: str
    city: str | None
    district: str | None
    rooms: str | None
    property_type: str | None
    agent_name: str | None


class ChatRequest(BaseModel):
    message: str
    conversation_id: UUID | None = None
    visitor_id: str


class ChatResponse(BaseModel):
    conversation_id: UUID
    reply: str


class LeadCreate(BaseModel):
    conversation_id: UUID
    visitor_id: str
    phone: str
    name: str | None = None
    consent: bool = True


class LeadResponse(BaseModel):
    id: UUID
    phone: str
    name: str | None
    budget_min: float | None
    budget_max: float | None
    preferred_regions: list[Any]
    credit_status: str | None
    interested_listing_ids: list[Any]
    summary: str | None
    created_at: datetime
    listing_title: str | None = None
