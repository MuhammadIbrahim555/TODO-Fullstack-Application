from pydantic_settings import BaseSettings
from typing import Optional


class Settings(BaseSettings):
    neon_db_url: str = "postgresql://neondb_owner:npg_xFH1vOBrA9yd@ep-quiet-math-a7g1bmrq-pooler.ap-southeast-2.aws.neon.tech/neondb?sslmode=require&channel_binding=require"
    better_auth_secret: str = "T9DUizuX0MhwNNL8X8rheN2xZmWnjPl5"
    better_auth_url: str = "http://localhost:3000"
    
    class Config:
        env_file = ".env"


settings = Settings()