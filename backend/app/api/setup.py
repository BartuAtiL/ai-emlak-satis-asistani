from uuid import UUID
from fastapi import APIRouter, Depends, HTTPException
from app.auth import get_current_user_id
from app.db import get_supabase
from app.models.schemas import SetupStartResponse, SetupQuestion, SetupCompleteRequest
from app.services.llm import generate_setup_questions, build_system_prompt
from app.services.portfolio import get_portfolio_matches

router = APIRouter(prefix="/api/listings", tags=["setup"])


def _get_owned_listing(db, listing_id: str, user_id: str) -> dict:
    result = db.table("listings").select("*").eq("id", listing_id).eq("agent_id", user_id).single().execute()
    if not result.data:
        raise HTTPException(status_code=404, detail="Listing not found")
    return result.data


@router.post("/{listing_id}/setup/start", response_model=SetupStartResponse)
def setup_start(listing_id: UUID, user_id: str = Depends(get_current_user_id)):
    db = get_supabase()
    listing = _get_owned_listing(db, str(listing_id), user_id)

    try:
        questions_raw = generate_setup_questions(listing)
    except Exception:
        questions_raw = [
            {"id": "q1", "question": "Aidat tutarı nedir?", "field_hint": "aidat"},
            {"id": "q2", "question": "Tapu durumu nedir (kat mülkiyeti / irtifak)?", "field_hint": "tapu"},
            {"id": "q3", "question": "Krediye uygun mu?", "field_hint": "kredi"},
            {"id": "q4", "question": "Görüntüleme için uygun saatler neler?", "field_hint": "goruntuleme"},
        ]

    questions = [
        SetupQuestion(id=q["id"], question=q["question"], field_hint=q.get("field_hint"))
        for q in questions_raw
    ]

    agent_row = db.table("listing_agents").select("id").eq("listing_id", str(listing_id)).single().execute()
    agent_id = agent_row.data["id"] if agent_row.data else None

    return SetupStartResponse(questions=questions, listing_agent_id=agent_id)


@router.post("/{listing_id}/setup/complete")
def setup_complete(
    listing_id: UUID,
    body: SetupCompleteRequest,
    user_id: str = Depends(get_current_user_id),
):
    db = get_supabase()
    listing = _get_owned_listing(db, str(listing_id), user_id)

    setup_answers = {a.question_id: a.answer for a in body.answers}
    profile = db.table("profiles").select("*").eq("id", user_id).single().execute()
    profile_data = profile.data or {}

    portfolio = get_portfolio_matches(
        db, user_id, str(listing_id), city=listing.get("city"), limit=5
    )

    system_prompt = build_system_prompt(
        listing, profile_data, setup_answers, portfolio, body.tone
    )

    db.table("listing_agents").update(
        {
            "system_prompt": system_prompt,
            "setup_answers": setup_answers,
            "tone": body.tone,
            "is_ready": True,
        }
    ).eq("listing_id", str(listing_id)).execute()

    db.table("listings").update({"status": "active"}).eq("id", str(listing_id)).execute()

    return {"ok": True, "slug": listing["slug"]}
