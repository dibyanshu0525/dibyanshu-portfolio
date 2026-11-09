from fastapi import APIRouter
from app.api.v1.endpoints import health, projects, contact, blog

api_router = APIRouter()

api_router.include_router(health.router, tags=["Health"])
api_router.include_router(projects.router, prefix="/projects", tags=["Projects"])
api_router.include_router(contact.router, prefix="/contact", tags=["Contact"])
api_router.include_router(blog.router, prefix="/blog", tags=["Medium Blog"])
