from dataclasses import dataclass
from datetime import date
from decimal import Decimal

@dataclass(slots=True)
class PaymentHistory:
    trade_id:str
    previous_amount:Decimal
    previous_rate:Decimal
    difference:Decimal
    payment_date:date
    comments:str=""
