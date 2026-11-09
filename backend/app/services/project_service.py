from typing import List, Optional
from app.repositories.project_repo import project_repo
from app.schemas.project import ProjectResponse, ProjectListResponse


class ProjectService:
    def get_all_projects(self) -> ProjectListResponse:
        projects = project_repo.get_all()
        return ProjectListResponse(total=len(projects), projects=projects)

    def get_project_by_slug(self, slug: str) -> Optional[ProjectResponse]:
        return project_repo.get_by_slug(slug)

    def get_featured_projects(self) -> List[ProjectResponse]:
        return project_repo.get_featured()


project_service = ProjectService()
