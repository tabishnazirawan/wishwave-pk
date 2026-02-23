# WishWave.pk — Group Wish Routes
from fastapi import APIRouter
from pydantic import BaseModel
from app.database import supabase

router = APIRouter()

class MessageCreate(BaseModel):
    wish_id: str
    sender_name: str
    message_text: str

@router.post("/message")
async def add_group_message(data: MessageCreate):
    """Group wish mein message add karo"""
    if not data.sender_name.strip() or not data.message_text.strip():
        return {"success": False, "error": "Name aur message required hain"}

    result = supabase.table("wish_messages").insert({
        "wish_id": data.wish_id,
        "sender_name": data.sender_name[:100],
        "message_text": data.message_text[:300],
    }).execute()

    return {"success": True, "message": result.data[0] if result.data else {}}

@router.get("/{wish_id}/messages")
async def get_messages(wish_id: str):
    """Wish ke sab messages fetch karo"""
    result = supabase.table("wish_messages").select("*").eq(
        "wish_id", wish_id
    ).eq("is_approved", True).order("created_at").execute()

    return {"messages": result.data or []}
