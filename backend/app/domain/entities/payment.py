from dataclasses import dataclass
from datetime import date
from decimal import Decimal

@dataclass(slots=True)
class Payment:
    trade_id:str
    trade_type:str
    currency:str
    payment_amount:Decimal
    payment_date:date
    fixing_date:date
    pay_cycle:str
    tenor:int
    interest_rate:Decimal
    index:str
    calendar:str
    leg_type:str
    pay_receive:str
