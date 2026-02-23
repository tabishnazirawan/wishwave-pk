# WishWave.pk — Upload Routes (Stub — Step 10 mein implement hoga)
from fastapi import APIRouter
router = APIRouter()

@router.post("/photo")
async def upload_photo():
    """Cloudinary photo upload — Step 10 mein implement hoga"""
    return {"message": "Upload coming soon"}
