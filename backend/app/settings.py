from functools import lru_cache
from typing import Annotated

from fastapi import Depends
from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    model_config = SettingsConfigDict(env_file=".env")

    database_url: str
    version: str = "unknown"


@lru_cache(maxsize=1)
def get_settings() -> Settings:
    return Settings()


DependsSettings = Annotated[Settings, Depends(get_settings)]
