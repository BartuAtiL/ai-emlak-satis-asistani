from uuid import UUID
from fastapi import APIRouter, Depends, HTTPException
from nanoid import generate
from app.auth import get_current_user_id
from app.db import get_supabase
from app.models.schemas import ListingCreate, ListingUpdate, ListingResponse

router = APIRouter(prefix="/api/listings", tags=["listings"])


def _slug() -> str:
    return generate(size=10)


def _to_response(row: dict, is_ready: bool = False) -> ListingResponse:
    return ListingResponse(
        id=row["id"],
        agent_id=row["agent_id"],
        external_url=row.get("external_url"),
        title=row["title"],
        price=float(row["price"]) if row.get("price") is not None else None,
        currency=row.get("currency", "TRY"),
        city=row.get("city"),
        district=row.get("district"),
        rooms=row.get("rooms"),
        sqm=float(row["sqm"]) if row.get("sqm") is not None else None,
        property_type=row.get("property_type"),
        description=row.get("description"),
        status=row["status"],
        slug=row["slug"],
        created_at=row["created_at"],
        is_ready=is_ready,
    )


@router.get("", response_model=list[ListingResponse])
def list_listings(user_id: str = Depends(get_current_user_id)):
    db = get_supabase()
    result = db.table("listings").select("*").eq("agent_id", user_id).order("created_at", desc=True).execute()
    listings = result.data or []
    ready_map: dict[str, bool] = {}
    if listings:
        ids = [l["id"] for l in listings]
        agents = db.table("listing_agents").select("listing_id, is_ready").in_("listing_id", ids).execute()
        for a in agents.data or []:
            ready_map[a["listing_id"]] = a.get("is_ready", False)
    return [_to_response(l, ready_map.get(l["id"], False)) for l in listings]


@router.post("", response_model=ListingResponse)
def create_listing(body: ListingCreate, user_id: str = Depends(get_current_user_id)):
    db = get_supabase()
    row = {
        "agent_id": user_id,
        "external_url": body.external_url,
        "title": body.title,
        "price": body.price,
        "currency": body.currency,
        "city": body.city,
        "district": body.district,
        "rooms": body.rooms,
        "sqm": body.sqm,
        "property_type": body.property_type,
        "description": body.description,
        "status": body.status,
        "slug": _slug(),
    }
    result = db.table("listings").insert(row).execute()
    if not result.data:
        raise HTTPException(status_code=500, detail="Failed to create listing")
    listing = result.data[0]
    db.table("listing_agents").insert({"listing_id": listing["id"]}).execute()
    return _to_response(listing, False)


@router.get("/{listing_id}", response_model=ListingResponse)
def get_listing(listing_id: UUID, user_id: str = Depends(get_current_user_id)):
    db = get_supabase()
    result = db.table("listings").select("*").eq("id", str(listing_id)).eq("agent_id", user_id).single().execute()
    if not result.data:
        raise HTTPException(status_code=404, detail="Listing not found")
    agent = db.table("listing_agents").select("is_ready").eq("listing_id", str(listing_id)).single().execute()
    is_ready = agent.data.get("is_ready", False) if agent.data else False
    return _to_response(result.data, is_ready)


@router.patch("/{listing_id}", response_model=ListingResponse)
def update_listing(
    listing_id: UUID,
    body: ListingUpdate,
    user_id: str = Depends(get_current_user_id),
):
    db = get_supabase()
    updates = {k: v for k, v in body.model_dump().items() if v is not None}
    if not updates:
        return get_listing(listing_id, user_id)
    result = (
        db.table("listings")
        .update(updates)
        .eq("id", str(listing_id))
        .eq("agent_id", user_id)
        .execute()
    )
    if not result.data:
        raise HTTPException(status_code=404, detail="Listing not found")
    agent = db.table("listing_agents").select("is_ready").eq("listing_id", str(listing_id)).single().execute()
    is_ready = agent.data.get("is_ready", False) if agent.data else False
    return _to_response(result.data[0], is_ready)
