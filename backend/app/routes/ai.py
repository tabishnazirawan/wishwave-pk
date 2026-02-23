# ============================================================
# WishWave.pk — AI Routes
# POST /api/ai/generate-poem
# ============================================================

from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from typing import Optional
import logging
from app.services.ai_service import generate_poem, Relationship, Tone

router = APIRouter(tags=["AI"])
logger = logging.getLogger("wishwave_ai")

# ==============================
# Request & Response Models
# ==============================

class PoemRequest(BaseModel):
    relationship: str
    recipient_name: str
    personal_details: Optional[str] = ""
    tone: str = "romantic"

class PoemResponse(BaseModel):
    poem: str
    provider: str  # claude | gemini | template

# ==============================
# Endpoint
# ==============================

@router.post("/generate-poem", response_model=PoemResponse)
async def generate_birthday_poem(data: PoemRequest):

    # 1. Convert relationship to Enum
    try:
        rel_enum = Relationship(data.relationship)
    except ValueError:
        raise HTTPException(
            status_code=400,
            detail=f"Invalid relationship: {data.relationship}"
        )

    # 2. Convert tone to Enum
    try:
        tone_enum = Tone(data.tone)
    except ValueError:
        tone_enum = Tone.romantic  # default fallback

    # 3. Call AI Service
    result = await generate_poem(
        relationship=rel_enum,
        recipient_name=data.recipient_name,
        personal_details=data.personal_details or "",
        tone=tone_enum,
    )

    # 4. 🔥 CRASH PROTECTION: Check if result is None
    if not result or "poem" not in result:
        logger.error("AI service returned None. Serving template fallback.")
        
        # Manually create a fallback poem to avoid 500 error
        fallback_poem = f"Happy Birthday, {data.recipient_name}! Wishing you a day filled with love and laughter."
        
        return PoemResponse(
            poem=fallback_poem,
            provider="template"
        )

    # 5. Success Response
    return PoemResponse(
        poem=result["poem"],
        provider=result["provider"]
    )