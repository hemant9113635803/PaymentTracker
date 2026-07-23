"""BigQuery connection manager."""
from threading import Lock
from google.cloud import bigquery
from .credentials import load_credentials
from .settings import get_bigquery_settings

class BigQueryConnection:
    _client=None
    _lock=Lock()

    @classmethod
    def client(cls)->bigquery.Client:
        if cls._client is None:
            with cls._lock:
                if cls._client is None:
                    s=get_bigquery_settings()
                    cls._client=bigquery.Client(
                        project=s.project_id,
                        credentials=load_credentials(),
                        location=s.location
                    )
        return cls._client

    @classmethod
    def health_check(cls)->bool:
        list(cls.client().query("SELECT 1").result())
        return True
