from fastapi.testclient import TestClient
from app.main import app

client = TestClient(app)


def test_list_all_projects():
    response = client.get("/api/v1/projects")
    assert response.status_code == 200
    data = response.json()
    assert data["total"] >= 2
    assert any(p["slug"] == "datapilot-ai-conversational-bi" for p in data["projects"])


def test_list_featured_projects():
    response = client.get("/api/v1/projects?featured=true")
    assert response.status_code == 200
    data = response.json()
    assert all(p["featured"] is True for p in data["projects"])


def test_get_project_by_slug_success():
    response = client.get("/api/v1/projects/datapilot-ai-conversational-bi")
    assert response.status_code == 200
    data = response.json()
    assert data["title"].startswith("DataPilot")
    assert "FastAPI" in data["technologies"]


def test_get_project_by_slug_not_found():
    response = client.get("/api/v1/projects/non-existent-project-xyz")
    assert response.status_code == 404
