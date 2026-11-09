from typing import List, Optional
from pydantic import BaseModel, Field


class ProjectMetric(BaseModel):
    label: str
    value: str


class ProjectBase(BaseModel):
    slug: str
    title: str
    role: str
    timeline: str
    client: Optional[str] = None
    category: str
    summary: str
    description: str
    technologies: List[str]
    metrics: List[ProjectMetric] = []
    features: List[str] = []
    challenges: Optional[List[str]] = []
    architecture: Optional[List[str]] = []
    live_url: Optional[str] = None
    github_url: Optional[str] = None
    featured: bool = False
    priority: int = 1


class ProjectResponse(ProjectBase):
    pass


class ProjectListResponse(BaseModel):
    total: int
    projects: List[ProjectResponse]
