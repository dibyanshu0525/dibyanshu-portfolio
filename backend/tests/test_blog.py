from fastapi.testclient import TestClient
from app.main import app

client = TestClient(app)


def test_get_medium_blog_feed():
    response = client.get("/api/v1/blog")
    assert response.status_code == 200
    data = response.json()
    assert data["status"] in ("ok", "fallback")
    assert data["total"] > 0
    assert len(data["items"]) > 0
    assert "title" in data["items"][0]
    assert "link" in data["items"][0]
