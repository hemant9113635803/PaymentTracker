from pydantic import BaseModel, Field

class PaymentResponse(BaseModel):
    trade_id:str
    status:str
    message:str=""
