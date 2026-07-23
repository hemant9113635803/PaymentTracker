from pydantic import BaseModel, Field

class PaymentRequest(BaseModel):
    trade_id:str=Field(min_length=1)
