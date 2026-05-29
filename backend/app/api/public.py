from uuid import UUID
from fastapi import APIRouter, HTTPException
from app.db import get_supabase
from app.models.schemas import PublicAgentInfo, ChatRequest, ChatResponse, LeadCreate, LeadResponse
from app.services.llm import chat_completion, extract_lead
from app.services.portfolio import get_portfolio_matches

router = APIRouter(prefix="/api/public", tags=["public"])


def _get_agent_by_slug(slug: str) -> tuple[dict, dict, dict]:
    db = get_supabase()
    listing = db.table("listings").select("*").eq("slug", slug).eq("status", "active").single().execute()
    if not listing.data:
        raise HTTPException(status_code=404, detail="Agent not found or not active")
    la = db.table("listing_agents").select("*").eq("listing_id", listing.data["id"]).single().execute()
    if not la.data or not la.data.get("is_ready"):
        raise HTTPException(status_code=404, detail="AI agent not ready")
    profile = db.table("profiles").select("*").eq("id", listing.data["agent_id"]).single().execute()
    return listing.data, la.data, profile.data or {}


@router.get("/agents/{slug}", response_model=PublicAgentInfo)
def get_public_agent(slug: str):
    listing, _, profile = _get_agent_by_slug(slug)
    return PublicAgentInfo(
        slug=listing["slug"],
        title=listing["title"],
        price=float(listing["price"]) if listing.get("price") else None,
        currency=listing.get("currency", "TRY"),
        city=listing.get("city"),
        district=listing.get("district"),
        rooms=listing.get("rooms"),
        property_type=listing.get("property_type"),
        agent_name=profile.get("full_name") or profile.get("agency_name"),
    )


@router.post("/agents/{slug}/chat", response_model=ChatResponse)
def public_chat(slug: str, body: ChatRequest):
    listing, listing_agent, _ = _get_agent_by_slug(slug)
    db = get_supabase()

    conversation_id = body.conversation_id
    if conversation_id:
        conv = (
            db.table("conversations")
            .select("id")
            .eq("id", str(conversation_id))
            .eq("listing_agent_id", listing_agent["id"])
            .single()
            .execute()
        )
        if not conv.data:
            raise HTTPException(status_code=404, detail="Conversation not found")
    else:
        conv_insert = (
            db.table("conversations")
            .insert(
                {
                    "listing_agent_id": listing_agent["id"],
                    "visitor_id": body.visitor_id,
                }
            )
            .execute()
        )
        conversation_id = conv_insert.data[0]["id"]

    db.table("messages").insert(
        {"conversation_id": str(conversation_id), "role": "user", "content": body.message}
    ).execute()

    history_rows = (
        db.table("messages")
        .select("role, content")
        .eq("conversation_id", str(conversation_id))
        .order("created_at")
        .execute()
    )
    history = [{"role": r["role"], "content": r["content"]} for r in (history_rows.data or [])[:-1]]

    portfolio = get_portfolio_matches(
        db, listing["agent_id"], listing["id"], city=listing.get("city"), limit=5
    )
    system_prompt = listing_agent.get("system_prompt") or "Sen bir emlak asistanısın."

    reply = chat_completion(system_prompt, history, body.message)

    db.table("messages").insert(
        {"conversation_id": str(conversation_id), "role": "assistant", "content": reply}
    ).execute()

    return ChatResponse(conversation_id=conversation_id, reply=reply)


@router.post("/agents/{slug}/lead", response_model=LeadResponse)
def create_lead(slug: str, body: LeadCreate):
    if not body.consent:
        raise HTTPException(status_code=400, detail="Consent required")

    listing, listing_agent, _ = _get_agent_by_slug(slug)
    db = get_supabase()

    conv = (
        db.table("conversations")
        .select("id")
        .eq("id", str(body.conversation_id))
        .eq("listing_agent_id", listing_agent["id"])
        .eq("visitor_id", body.visitor_id)
        .single()
        .execute()
    )
    if not conv.data:
        raise HTTPException(status_code=404, detail="Conversation not found")

    messages = (
        db.table("messages")
        .select("role, content")
        .eq("conversation_id", str(body.conversation_id))
        .order("created_at")
        .execute()
    )
    conv_text = "\n".join(f"{m['role']}: {m['content']}" for m in (messages.data or []))

    try:
        extracted = extract_lead(conv_text)
    except Exception:
        extracted = {
            "budget_min": None,
            "budget_max": None,
            "preferred_regions": [],
            "credit_status": None,
            "interested_listing_titles": [listing["title"]],
            "summary": "Müşteri iletişim bilgisi bıraktı.",
        }

    interested_ids = [listing["id"]]
    if extracted.get("interested_listing_titles"):
        titles = extracted["interested_listing_titles"]
        others = (
            db.table("listings")
            .select("id, title")
            .eq("agent_id", listing["agent_id"])
            .in_("title", titles)
            .execute()
        )
        for o in others.data or []:
            if o["id"] not in interested_ids:
                interested_ids.append(o["id"])

    lead_row = {
        "conversation_id": str(body.conversation_id),
        "agent_id": listing["agent_id"],
        "phone": body.phone,
        "name": body.name,
        "budget_min": extracted.get("budget_min"),
        "budget_max": extracted.get("budget_max"),
        "preferred_regions": extracted.get("preferred_regions", []),
        "credit_status": extracted.get("credit_status"),
        "interested_listing_ids": interested_ids,
        "summary": extracted.get("summary"),
        "raw_extract": extracted,
    }
    result = db.table("leads").insert(lead_row).execute()
    db.table("conversations").update({"status": "completed"}).eq(
        "id", str(body.conversation_id)
    ).execute()

    row = result.data[0]
    return LeadResponse(
        id=row["id"],
        phone=row["phone"],
        name=row.get("name"),
        budget_min=float(row["budget_min"]) if row.get("budget_min") else None,
        budget_max=float(row["budget_max"]) if row.get("budget_max") else None,
        preferred_regions=row.get("preferred_regions") or [],
        credit_status=row.get("credit_status"),
        interested_listing_ids=row.get("interested_listing_ids") or [],
        summary=row.get("summary"),
        created_at=row["created_at"],
        listing_title=listing["title"],
    )
