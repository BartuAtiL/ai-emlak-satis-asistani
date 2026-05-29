from fastapi import APIRouter, Depends
from app.auth import get_current_user_id
from app.db import get_supabase
from app.models.schemas import LeadResponse

router = APIRouter(prefix="/api/leads", tags=["leads"])


@router.get("", response_model=list[LeadResponse])
def list_leads(user_id: str = Depends(get_current_user_id)):
    db = get_supabase()
    result = (
        db.table("leads")
        .select("*")
        .eq("agent_id", user_id)
        .order("created_at", desc=True)
        .execute()
    )
    leads = result.data or []
    responses = []
    for row in leads:
        listing_title = None
        ids = row.get("interested_listing_ids") or []
        if ids:
            listing = db.table("listings").select("title").eq("id", ids[0]).single().execute()
            if listing.data:
                listing_title = listing.data.get("title")
        responses.append(
            LeadResponse(
                id=row["id"],
                phone=row["phone"],
                name=row.get("name"),
                budget_min=float(row["budget_min"]) if row.get("budget_min") else None,
                budget_max=float(row["budget_max"]) if row.get("budget_max") else None,
                preferred_regions=row.get("preferred_regions") or [],
                credit_status=row.get("credit_status"),
                interested_listing_ids=ids,
                summary=row.get("summary"),
                created_at=row["created_at"],
                listing_title=listing_title,
            )
        )
    return responses
