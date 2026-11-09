from typing import Optional
from fastapi import APIRouter, HTTPException, Query, status
from app.services.project_service import project_service
from app.schemas.project import ProjectResponse, ProjectListResponse

router = APIRouter()


@router.get("", response_model=ProjectListResponse, summary="List Projects")
async def get_projects(
    featured: Optional[bool] = Query(None, description="Filter by featured status")
):
    if featured is True:
        featured_list = project_service.get_featured_projects()
        return ProjectListResponse(total=len(featured_list), projects=featured_list)
    return project_service.get_all_projects()


@router.get("/{slug}", response_model=ProjectResponse, summary="Get Project By Slug")
async def get_project_by_slug(slug: str):
    project = project_service.get_project_by_slug(slug)
    if not project:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Project with slug '{slug}' not found.",
        )
    return project
