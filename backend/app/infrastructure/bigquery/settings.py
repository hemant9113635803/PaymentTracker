"""
BigQuery configuration.
"""
from functools import lru_cache
from pathlib import Path
from pydantic import Field
from pydantic_settings import BaseSettings, SettingsConfigDict

class BigQuerySettings(BaseSettings):
    project_id: str = Field(..., alias="GCP_PROJECT")
    dataset: str = Field(..., alias="BIGQUERY_DATASET")
    location: str = Field(default="asia-south1", alias="BIGQUERY_LOCATION")
    timeout_seconds: int = Field(default=30, alias="BIGQUERY_TIMEOUT", ge=1)
    max_results: int = Field(default=10000, alias="BIGQUERY_MAX_RESULTS", ge=1)
    retry_count: int = Field(default=3, alias="BIGQUERY_RETRY_COUNT", ge=0)
    credentials_path: Path | None = Field(default=None, alias="GOOGLE_APPLICATION_CREDENTIALS")

    model_config = SettingsConfigDict(
        env_file=".env",
        extra="ignore",
        case_sensitive=False,
    )

@lru_cache
def get_bigquery_settings() -> BigQuerySettings:
    return BigQuerySettings()
