from pydantic_settings import BaseSettings
from typing import List

class Settings(BaseSettings):
    APP_NAME: str = "Wellspring Wellness Platform"
    DATABASE_URL: str
    SECRET_KEY: str
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 30
    CORS_ORIGINS: List[str] = ["http://localhost:5173"]
    
    # AWS Configuration
    AWS_REGION: str = "us-east-1"
    AWS_S3_BUCKET: str = ""
    SES_FROM_EMAIL: str = "noreply@example.com"
    FIREHOSE_STREAM: str = "wellspring-analytics-dev"
    
    class Config:
        env_file = ".env"
        case_sensitive = True

settings = Settings()
