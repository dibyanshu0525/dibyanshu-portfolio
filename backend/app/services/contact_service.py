from app.repositories.contact_repo import contact_repo
from app.schemas.contact import ContactCreate, ContactResponse
from app.core.security import sanitize_input
from app.core.logging import logger


class ContactService:
    def process_contact_submission(self, payload: ContactCreate) -> ContactResponse:
        sanitized_data = {
            "name": sanitize_input(payload.name),
            "email": payload.email,
            "subject": sanitize_input(payload.subject),
            "message": sanitize_input(payload.message),
        }
        
        saved_record = contact_repo.save_submission(sanitized_data)
        logger.info(
            f"New contact submission received from {sanitized_data['name']} <{sanitized_data['email']}>: {sanitized_data['subject']}"
        )
        
        return ContactResponse(
            success=True,
            message="Thank you! Your message has been sent successfully. Dibyanshu will get back to you shortly.",
        )


contact_service = ContactService()
