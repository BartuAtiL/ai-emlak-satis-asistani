def get_portfolio_matches(
    db,
    agent_id: str,
    exclude_listing_id: str,
    budget_min: float | None = None,
    budget_max: float | None = None,
    city: str | None = None,
    rooms: str | None = None,
    limit: int = 5,
) -> list[dict]:
    query = (
        db.table("listings")
        .select("*")
        .eq("agent_id", agent_id)
        .eq("status", "active")
        .neq("id", exclude_listing_id)
    )
    if city:
        query = query.ilike("city", f"%{city}%")
    if rooms:
        query = query.eq("rooms", rooms)

    result = query.limit(limit * 2).execute()
    listings = result.data or []

    if budget_max is not None:
        listings = [l for l in listings if l.get("price") is None or float(l["price"]) <= budget_max * 1.15]
    if budget_min is not None:
        listings = [l for l in listings if l.get("price") is None or float(l["price"]) >= budget_min * 0.85]

    return listings[:limit]
