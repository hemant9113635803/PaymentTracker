from pydantic import BaseModel, Field

class ValidationResponse(BaseModel):
    trade_id:str
    passed:bool
    confidence:float=1.0
