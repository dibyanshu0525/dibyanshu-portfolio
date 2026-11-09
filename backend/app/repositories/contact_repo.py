from typing import List, Dict, Any
from datetime import datetime, timezone


CONTACT_SUBMISSIONS: List[Dict[str, Any]] = []


class ContactRepository:
    def save_submission(self, data: Dict[str, Any]) -> Dict[str, Any]:
        record = {
            "id": len(CONTACT_SUBMISSIONS) + 1,
            **data,
            "created_at": datetime.now(timezone.utc).isoformat(),
            "status": "received",
        }
        CONTACT_SUBMISSIONS.append(record)
        return record

    def get_all(self) -> List[Dict[str, Any]]:
        return CONTACT_SUBMISSIONS


contact_repo = ContactRepository()
