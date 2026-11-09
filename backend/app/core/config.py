from typing import List, Union
from pydantic import AnyHttpUrl, field_validator
from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    PROJECT_NAME: str = "Dibyanshu Sharma Portfolio API"
    VERSION: str = "1.0.0"
    API_V1_STR: str = "/api/v1"
    ENVIRONMENT: str = "development"
    
    # CORS
    CORS_ORIGINS: List[str] = [
        "http://localhost:3000",
        "http://127.0.0.1:3000",
        "http://localhost:8000",
        "https://*.onrender.com",
    ]
    
    @field_validator("CORS_ORIGINS", mode="before")
    @classmethod
    def assemble_cors_origins(cls, v: Union[str, List[str]]) -> List[str]:
        if isinstance(v, str):
            if v == "*":
                return ["*"]
            if not v.startswith("["):
                return [i.strip() for i in v.split(",") if i.strip()]
        elif isinstance(v, list):
            return v
        return ["*"]

    # Medium configuration
    MEDIUM_USERNAME: str = "dibyanshusharma16"
    MEDIUM_FEED_URL: str = "https://medium.com/feed/@dibyanshusharma16"
    MEDIUM_RSS2JSON_URL: str = "https://api.rss2json.com/v1/api.json?rss_url=https://medium.com/feed/@dibyanshusharma16"
    CACHE_TTL_SECONDS: int = 3600  # 1 hour
    
    # Contact
    CONTACT_NOTIFICATION_EMAIL: str = "dibyanshusharma16@gmail.com"

    model_config = SettingsConfigDict(
        env_file=".env",
        env_file_encoding="utf-8",
        case_sensitive=True,
        extra="ignore",
    )


settings = Settings()
