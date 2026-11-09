from fastapi import APIRouter, status
from app.schemas.contact import ContactCreate, ContactResponse
from app.services.contact_service import contact_service

router = APIRouter()


@router.post("", response_model=ContactResponse, status_code=status.HTTP_201_CREATED, summary="Send Contact Message")
async def send_contact_message(payload: ContactCreate):
    return contact_service.process_contact_submission(payload)
