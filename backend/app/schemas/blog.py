from typing import List, Optional
from pydantic import BaseModel


class BlogPost(BaseModel):
    id: str
    title: str
    link: str
    pub_date: str
    author: str = "Dibyanshu Sharma"
    thumbnail: Optional[str] = None
    excerpt: str
    content: Optional[str] = None
    categories: List[str] = []
    reading_time_minutes: int = 5


class BlogFeedResponse(BaseModel):
    status: str
    medium_url: str
    total: int
    items: List[BlogPost]
