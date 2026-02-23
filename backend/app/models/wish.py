# ============================================================
# WishWave.pk — Wish Models (Pydantic)
# Request/Response validation ke liye
# ============================================================

from pydantic import BaseModel, Field
from typing import Optional, List
from datetime import datetime
from enum import Enum


# ===== ENUMS =====

class RelationshipType(str, Enum):
    girlfriend   = "girlfriend"
    boyfriend    = "boyfriend"
    mother       = "mother"
    father       = "father"
    sister       = "sister"
    brother      = "brother"
    husband      = "husband"
    wife         = "wife"
    best_friend  = "best-friend"


class MusicTrack(str, Enum):
    soft_birthday        = "soft-birthday"
    emotional_piano      = "emotional-piano"
    party_vibes          = "party-vibes"
    romantic_instrumental = "romantic-instrumental"


class PoemTone(str, Enum):
    romantic   = "romantic"
    emotional  = "emotional"
    funny      = "funny"
    respectful = "respectful"


class PaymentStatus(str, Enum):
    pending = "pending"
    success = "success"
    failed  = "failed"


# ===== REQUEST MODELS =====

class PhotoCreate(BaseModel):
    photo_url: str
    quote_text: str = ""
    display_order: int
    is_custom: bool = False


class WishCreate(BaseModel):
    recipient_name: str = Field(..., min_length=1, max_length=100)
    creator_name: Optional[str] = Field(None, max_length=100)
    relationship_type: RelationshipType
    security_code: str = Field(..., min_length=6, max_length=6)
    poem_tone: PoemTone = PoemTone.romantic
    personal_details: Optional[str] = Field(None, max_length=500)
    music_track: MusicTrack = MusicTrack.soft_birthday
    midnight_surprise: bool = False
    photos: List[PhotoCreate] = []


class SecurityVerify(BaseModel):
    wish_id: str
    security_code: str


# ===== RESPONSE MODELS =====

class WishCreateResponse(BaseModel):
    success: bool
    wish_id: str
    share_url: str
    security_code: str
    poem: str
    ai_provider: str


class WishPublicResponse(BaseModel):
    wish_id: str
    recipient_name: str
    relationship_type: str
    music_track: str
    is_locked: bool
    unlock_time: Optional[str]
    created_at: str


class WishFullResponse(WishPublicResponse):
    """Security verify ke baad yeh milta hai"""
    photos: List[dict]
    ai_poem: Optional[str]
    messages: List[dict]
    is_paid: bool


class SecurityVerifyResponse(BaseModel):
    success: bool
    is_correct: bool
    message: Optional[str]
