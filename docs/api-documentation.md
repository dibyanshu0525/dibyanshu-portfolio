# FastAPI REST API Documentation

The portfolio backend provides RESTful endpoints under `/api/v1`. Interactive Swagger documentation is automatically generated and accessible at `http://localhost:8000/docs` (or `/redoc`).

---

## 1. Health Check

### `GET /api/v1/health`
Checks API service health and operational status.

**Response (200 OK):**
```json
{
  "status": "online",
  "service": "Dibyanshu Sharma Portfolio API",
  "version": "1.0.0",
  "timestamp": "2026-11-09T06:20:00.000000+00:00",
  "environment": "development"
}
```

---

## 2. Projects Catalog

### `GET /api/v1/projects`
Retrieves all portfolio projects with optional filtering by featured status.

**Query Parameters:**
- `featured` (boolean, optional): If `true`, returns only featured projects.

**Response (200 OK):**
```json
{
  "total": 4,
  "projects": [
    {
      "slug": "datapilot-ai-conversational-bi",
      "title": "DataPilot – AI Conversational BI Platform",
      "role": "Full Stack & AI Engineer",
      "timeline": "2025 - Present",
      "category": "AI & Conversational Analytics",
      "summary": "Enterprise conversational analytics platform...",
      "technologies": ["Python", "FastAPI", "Google Gemini", "Databricks", "Next.js"],
      "metrics": [
        { "label": "Query Speedup", "value": "10x Faster Inquiries" }
      ],
      "featured": true,
      "priority": 1
    }
  ]
}
```

### `GET /api/v1/projects/{slug}`
Retrieves complete details for an individual project.

**Path Parameters:**
- `slug` (string, required): Unique project identifier.

---

## 3. Dynamic Medium Blog Feed

### `GET /api/v1/blog`
Fetches and structures articles published by Dibyanshu Sharma on Medium (`https://dibyanshusharma16.medium.com/`).

**Query Parameters:**
- `force_refresh` (boolean, default: `false`): Bypasses local cache and initiates a fresh pull from Medium.

**Response (200 OK):**
```json
{
  "status": "ok",
  "medium_url": "https://dibyanshusharma16.medium.com/",
  "total": 3,
  "items": [
    {
      "id": "6cdec0f1edcc",
      "title": "Comparison of Enterprise Business Intelligence (BI) Platforms in 2026",
      "link": "https://dibyanshusharma16.medium.com/comparison-of-enterprise-business-intelligence-bi-platforms-in-2026-6cdec0f1edcc",
      "pub_date": "2026-05-02 15:38:43",
      "author": "Dibyanshu Sharma",
      "thumbnail": "https://cdn-images-1.medium.com/max/712/1*LqUutfOkeLBJ4m2VU_Wueg.png",
      "excerpt": "Microsoft Power BI holds about 23.2% market share and crossed 30M monthly users...",
      "categories": ["business-intelligence", "powerbi", "tableau", "analytics"],
      "reading_time_minutes": 7
    }
  ]
}
```

---

## 4. Contact Submission

### `POST /api/v1/contact`
Accepts visitor contact messages with input sanitization and verification.

**Request Body:**
```json
{
  "name": "Alex Carter",
  "email": "alex@enterprise.com",
  "subject": "Enterprise BI Optimization",
  "message": "Hi Dibyanshu, we would like to discuss our Power BI to Databricks migration."
}
```

**Response (201 Created):**
```json
{
  "success": true,
  "message": "Thank you! Your message has been sent successfully. Dibyanshu will get back to you shortly.",
  "timestamp": "2026-11-09T06:20:00.000000+00:00"
}
```
