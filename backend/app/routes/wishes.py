# ============================================================
# WishWave.pk — Wishes API Routes
# ============================================================

from fastapi import APIRouter, HTTPException, Request
from app.models.wish import (
    WishCreate, WishCreateResponse, WishPublicResponse,
    SecurityVerify, SecurityVerifyResponse
)
from app.services.ai_service import generate_poem, Relationship, Tone
from app.utils.security import (
    generate_security_code, generate_wish_id,
    verify_security_code, get_tonight_midnight
)
from app.database import supabase
from app.config import settings
from datetime import datetime, timedelta

router = APIRouter()


# ============================================================
# POST /wishes — Naya wish create karo
# ============================================================
@router.post("", response_model=WishCreateResponse)
async def create_wish(data: WishCreate, request: Request):

    # ===== IDs generate karo =====
    wish_id = generate_wish_id()
    while supabase.table("wishes").select("id").eq("wish_id", wish_id).execute().data:
        wish_id = generate_wish_id()

    # ===== AI Poem generate karo — ✅ Enum pass karo =====
    try:
        relationship_enum = Relationship(data.relationship_type.value)
        tone_enum = Tone(data.poem_tone.value)
    except ValueError:
        relationship_enum = Relationship.girlfriend
        tone_enum = Tone.romantic

    poem_result = await generate_poem(
        relationship=relationship_enum,
        recipient_name=data.recipient_name,
        personal_details=data.personal_details or "",
        tone=tone_enum,
    )

    # ✅ None fallback
    if not poem_result:
        poem_result = {
            "poem": f"Happy Birthday, {data.recipient_name}! Wishing you all the happiness in the world.",
            "provider": "fallback"
        }

    # ===== Unlock time set karo =====
    unlock_time = None
    if data.midnight_surprise:
        unlock_time = get_tonight_midnight().isoformat()

    # ===== Expires at (30 din baad) =====
    expires_at = (datetime.now() + timedelta(days=30)).isoformat()

    # ===== Database mein wish save karo =====
    wish_data = {
        "wish_id": wish_id,
        "creator_name": data.creator_name,
        "recipient_name": data.recipient_name,
        "relationship_type": data.relationship_type.value,
        "security_code": data.security_code.upper(),
        "unlock_time": unlock_time,
        "ai_poem": poem_result["poem"],
        "music_track": data.music_track.value,
        "poem_tone": data.poem_tone.value,
        "personal_details": data.personal_details,
        "expires_at": expires_at,
    }

    wish_result = supabase.table("wishes").insert(wish_data).execute()

    if not wish_result.data:
        raise HTTPException(status_code=500, detail="Wish save karne mein error")

    # ===== Photos save karo =====
    if data.photos:
        from app.utils.helpers import get_quotes_for_relationship
        quotes = get_quotes_for_relationship(data.relationship_type.value)

        photos_data = []
        for i, photo in enumerate(data.photos[:5]):  # free: max 5
            photos_data.append({
                "wish_id": wish_id,
                "photo_url": photo.photo_url,
                "quote_text": photo.quote_text or quotes[i % len(quotes)],
                "display_order": photo.display_order,
                "is_custom": photo.is_custom,
            })

        supabase.table("wish_photos").insert(photos_data).execute()

    share_url = f"{settings.FRONTEND_URL}/wish/{wish_id}"

    return WishCreateResponse(
        success=True,
        wish_id=wish_id,
        share_url=share_url,
        security_code=data.security_code.upper(),
        poem=poem_result["poem"],
        ai_provider=poem_result["provider"],
    )


# ============================================================
# GET /wishes/{wish_id}
# ============================================================
@router.get("/{wish_id}", response_model=WishPublicResponse)
async def get_wish(wish_id: str):
    result = supabase.table("wishes").select(
        "wish_id, recipient_name, relationship_type, music_track, unlock_time, created_at, expires_at"
    ).eq("wish_id", wish_id).execute()

    if not result.data:
        raise HTTPException(status_code=404, detail="Wish nahi mili ya expire ho gayi")

    wish = result.data[0]

    if wish.get("expires_at") and datetime.now().isoformat() > wish["expires_at"]:
        raise HTTPException(status_code=404, detail="Yeh wish expire ho gayi hai")

    is_locked = False
    if wish.get("unlock_time"):
        is_locked = datetime.now().isoformat() < wish["unlock_time"]

    supabase.rpc("increment_view_count", {"p_wish_id": wish_id}).execute()

    return WishPublicResponse(
        wish_id=wish["wish_id"],
        recipient_name=wish["recipient_name"],
        relationship_type=wish["relationship_type"],
        music_track=wish["music_track"],
        is_locked=is_locked,
        unlock_time=wish.get("unlock_time"),
        created_at=wish["created_at"],
    )


# ============================================================
# POST /wishes/{wish_id}/verify
# ============================================================
@router.post("/{wish_id}/verify", response_model=SecurityVerifyResponse)
async def verify_wish_security(wish_id: str, data: SecurityVerify):
    result = supabase.table("wishes").select("security_code").eq("wish_id", wish_id).execute()

    if not result.data:
        raise HTTPException(status_code=404, detail="Wish nahi mili")

    stored_code = result.data[0]["security_code"]
    is_correct = verify_security_code(data.security_code, stored_code)

    return SecurityVerifyResponse(
        success=True,
        is_correct=is_correct,
        message="Code sahi hai! 🎉" if is_correct else "Galat code — dobara try karo",
    )