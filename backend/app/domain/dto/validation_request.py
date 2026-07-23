from pydantic import BaseModel, Field

class ValidationRequest(BaseModel):
    trade_id:str
    run_ai:bool=False
