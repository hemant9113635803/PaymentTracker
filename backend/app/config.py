from pydantic_settings import BaseSettings, SettingsConfigDict
class Settings(BaseSettings):
 app_name:str="Payment Validation Agent"
 app_version:str="1.0.0"
 host:str="0.0.0.0"
 port:int=8000
 log_level:str="INFO"
 google_api_key:str=""
 gcp_project:str=""
 bigquery_dataset:str=""
 bigquery_location:str="asia-south1"
 model_config=SettingsConfigDict(env_file=".env",extra="ignore")
settings=Settings()
