import json
from pathlib import Path
from openai import OpenAI
from app.config import settings

PROMPTS_DIR = Path(__file__).parent.parent / "prompts"


def _load_prompt(name: str) -> str:
    return (PROMPTS_DIR / name).read_text(encoding="utf-8")


def get_client() -> OpenAI:
    if not settings.openai_api_key:
        raise RuntimeError("OPENAI_API_KEY not configured")
    return OpenAI(api_key=settings.openai_api_key)


async def complete(messages: list[dict], json_mode: bool = False) -> str:
    client = get_client()
    kwargs: dict = {
        "model": settings.openai_model,
        "messages": messages,
        "temperature": 0.4,
    }
    if json_mode:
        kwargs["response_format"] = {"type": "json_object"}
    response = client.chat.completions.create(**kwargs)
    return response.choices[0].message.content or ""


def generate_setup_questions(listing: dict) -> list[dict]:
    prompt = _load_prompt("setup_questions.txt").format(
        listing_json=json.dumps(listing, ensure_ascii=False, indent=2)
    )
    content = complete_sync(
        [
            {"role": "system", "content": "Sen emlak sektörü uzmanısın. Yalnızca JSON döndür."},
            {"role": "user", "content": prompt},
        ],
        json_mode=True,
    )
    data = json.loads(content)
    return data.get("questions", [])


def build_system_prompt(
    listing: dict,
    profile: dict,
    setup_answers: dict,
    portfolio: list[dict],
    tone: str,
) -> str:
    setup_lines = []
    for qid, ans in setup_answers.items():
        setup_lines.append(f"- {qid}: {ans}")
    setup_details = "\n".join(setup_lines) if setup_lines else "Ek detay yok."

    portfolio_lines = []
    for p in portfolio[:5]:
        portfolio_lines.append(
            f"- {p.get('title')}: {p.get('price')} {p.get('currency')}, "
            f"{p.get('city')}/{p.get('district')}, {p.get('rooms')} oda"
        )
    portfolio_summary = "\n".join(portfolio_lines) if portfolio_lines else "Başka aktif ilan yok."

    price = listing.get("price")
    price_str = f"{price:,.0f}" if price else "Belirtilmemiş"

    template = _load_prompt("listing_agent.txt")
    return template.format(
        agent_name=profile.get("full_name") or profile.get("agency_name") or "Emlak danışmanı",
        listing_title=listing.get("title", ""),
        price=price_str,
        currency=listing.get("currency", "TRY"),
        city=listing.get("city") or "-",
        district=listing.get("district") or "-",
        rooms=listing.get("rooms") or "-",
        sqm=listing.get("sqm") or "-",
        property_type=listing.get("property_type") or "-",
        description=listing.get("description") or "-",
        setup_details=setup_details,
        portfolio_summary=portfolio_summary,
        tone=tone,
    )


def chat_completion(system_prompt: str, history: list[dict], user_message: str) -> str:
    messages = [{"role": "system", "content": system_prompt}]
    messages.extend(history[-20:])
    messages.append({"role": "user", "content": user_message})
    return complete_sync(messages)


def extract_lead(conversation_text: str) -> dict:
    prompt = _load_prompt("lead_extract.txt").format(conversation_text=conversation_text)
    content = complete_sync(
        [
            {"role": "system", "content": "Yalnızca geçerli JSON döndür."},
            {"role": "user", "content": prompt},
        ],
        json_mode=True,
    )
    return json.loads(content)


def complete_sync(messages: list[dict], json_mode: bool = False) -> str:
    client = get_client()
    kwargs: dict = {
        "model": settings.openai_model,
        "messages": messages,
        "temperature": 0.4,
    }
    if json_mode:
        kwargs["response_format"] = {"type": "json_object"}
    response = client.chat.completions.create(**kwargs)
    return response.choices[0].message.content or ""
