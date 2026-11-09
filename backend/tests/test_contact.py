from fastapi.testclient import TestClient
from app.main import app

client = TestClient(app)


def test_contact_submission_success():
    payload = {
        "name": "Jane Recruiter",
        "email": "jane@techcorp.com",
        "subject": "Senior BI Lead Opportunity",
        "message": "Hi Dibyanshu, we were impressed by your work on DataPilot and Power BI optimization."
    }
    response = client.post("/api/v1/contact", json=payload)
    assert response.status_code == 201
    data = response.json()
    assert data["success"] is True
    assert "Dibyanshu" in data["message"]


def test_contact_submission_invalid_email():
    payload = {
        "name": "Jane",
        "email": "not-an-email",
        "subject": "Hello",
        "message": "Testing invalid email payload."
    }
    response = client.post("/api/v1/contact", json=payload)
    assert response.status_code == 422
