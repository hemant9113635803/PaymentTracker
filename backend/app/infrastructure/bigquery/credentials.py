"""Credential loading utilities."""
from pathlib import Path
import os
from google.oauth2 import service_account
from google.auth import default

def load_credentials():
    path=os.getenv("GOOGLE_APPLICATION_CREDENTIALS")
    if path and Path(path).exists():
        return service_account.Credentials.from_service_account_file(path)
    creds,_=default()
    return creds
