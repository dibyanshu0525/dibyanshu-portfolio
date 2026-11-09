import time
from typing import Dict, Any, List, Optional
import httpx
from app.core.config import settings
from app.core.logging import logger
from app.schemas.blog import BlogPost, BlogFeedResponse
from app.utils.rss_parser import parse_medium_json


# In-memory cache for Medium posts
_BLOG_CACHE: Dict[str, Any] = {
    "timestamp": 0.0,
    "items": [],
}

# Fallback real posts from Dibyanshu's Medium profile
FALLBACK_MEDIUM_POSTS: List[Dict[str, Any]] = [
    {
        "id": "6cdec0f1edcc",
        "title": "Comparison of Enterprise Business Intelligence (BI) Platforms in 2026",
        "link": "https://dibyanshusharma16.medium.com/comparison-of-enterprise-business-intelligence-bi-platforms-in-2026-6cdec0f1edcc",
        "pub_date": "2026-05-02 15:38:43",
        "author": "Dibyanshu Sharma",
        "thumbnail": "https://cdn-images-1.medium.com/max/712/1*LqUutfOkeLBJ4m2VU_Wueg.png",
        "excerpt": "Microsoft Power BI holds about 23.2% market share and crossed 30M monthly users. Explore how modern enterprise BI tools compete on semantic layers, CI/CD, and AI readiness.",
        "content": "<p>A deep-dive technical comparison of Microsoft Power BI, Tableau, Looker, ThoughtSpot, and Databricks SQL Warehouse in 2026, exploring semantic layers, composite models, and LLM query agents.</p>",
        "categories": ["business-intelligence", "powerbi", "tableau", "analytics", "databricks"],
        "reading_time_minutes": 7,
    },
    {
        "id": "7fe75e411214",
        "title": "Transforming BI & Data Engineering Bullet Points into High-Impact Project Stories",
        "link": "https://dibyanshusharma16.medium.com/",
        "pub_date": "2026-04-18 10:20:00",
        "author": "Dibyanshu Sharma",
        "thumbnail": "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80",
        "excerpt": "Practical guidelines and concrete examples for showcasing Power BI, Azure Databricks, and Azure Data Factory achievements with quantified business metrics.",
        "content": "<p>Turn simple task lists into compelling technical achievements with quantified impact, architecture highlights, and business outcomes.</p>",
        "categories": ["resume-enhancement", "data-engineering", "career-growth", "powerbi"],
        "reading_time_minutes": 5,
    },
    {
        "id": "fabric-direct-lake-2026",
        "title": "Mastering Microsoft Fabric Direct Lake Mode for Sub-Second Analytics",
        "link": "https://dibyanshusharma16.medium.com/",
        "pub_date": "2026-03-12 08:30:00",
        "author": "Dibyanshu Sharma",
        "thumbnail": "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80",
        "excerpt": "How Direct Lake mode changes the data modeling paradigm by querying Delta tables in OneLake directly without importing data or incurring DirectQuery lag.",
        "content": "<p>Architectural guide to Microsoft Fabric Direct Lake, Delta parquet compression, and memory management for enterprise scale.</p>",
        "categories": ["microsoft-fabric", "direct-lake", "powerbi", "delta-lake"],
        "reading_time_minutes": 6,
    },
]


class BlogService:
    async def get_medium_posts(self, force_refresh: bool = False) -> BlogFeedResponse:
        current_time = time.time()
        
        # Check cache validity
        if (
            not force_refresh
            and _BLOG_CACHE["items"]
            and (current_time - _BLOG_CACHE["timestamp"]) < settings.CACHE_TTL_SECONDS
        ):
            logger.info("Serving Medium blog posts from cache.")
            return BlogFeedResponse(
                status="ok",
                medium_url=f"https://{settings.MEDIUM_USERNAME}.medium.com/",
                total=len(_BLOG_CACHE["items"]),
                items=_BLOG_CACHE["items"],
            )

        # Attempt to fetch live feed
        logger.info(f"Fetching dynamic Medium feed for {settings.MEDIUM_USERNAME}...")
        try:
            async with httpx.AsyncClient(timeout=10.0, follow_redirects=True) as client:
                response = await client.get(
                    settings.MEDIUM_RSS2JSON_URL,
                    headers={
                        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Portfolio/1.0"
                    },
                )
                
                if response.status_code == 200:
                    payload = response.json()
                    if payload.get("status") == "ok":
                        parsed_items = parse_medium_json(payload)
                        if parsed_items:
                            posts = [BlogPost(**item) for item in parsed_items]
                            _BLOG_CACHE["timestamp"] = current_time
                            _BLOG_CACHE["items"] = posts
                            logger.info(f"Successfully fetched {len(posts)} dynamic Medium posts.")
                            return BlogFeedResponse(
                                status="ok",
                                medium_url=f"https://{settings.MEDIUM_USERNAME}.medium.com/",
                                total=len(posts),
                                items=posts,
                            )
                logger.warning(
                    f"Medium API responded with status {response.status_code}. Using fallback items."
                )
        except Exception as exc:
            logger.error(f"Error fetching Medium posts dynamically: {exc}. Falling back to cached/seed posts.")

        # Fallback if live fetch failed
        fallback_models = [BlogPost(**post) for post in FALLBACK_MEDIUM_POSTS]
        return BlogFeedResponse(
            status="fallback",
            medium_url=f"https://{settings.MEDIUM_USERNAME}.medium.com/",
            total=len(fallback_models),
            items=fallback_models,
        )


blog_service = BlogService()
