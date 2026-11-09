from fastapi import APIRouter, Query
from app.services.blog_service import blog_service
from app.schemas.blog import BlogFeedResponse

router = APIRouter()


@router.get("", response_model=BlogFeedResponse, summary="Get Dynamic Medium Blog Feed")
async def get_blog_posts(
    force_refresh: bool = Query(False, description="Bypass cache and fetch fresh feed from Medium")
):
    """
    Dynamically fetches and parses the latest articles published by Dibyanshu Sharma on Medium.
    Provides cached responses with intelligent fallback if Medium or network is constrained.
    """
    return await blog_service.get_medium_posts(force_refresh=force_refresh)
