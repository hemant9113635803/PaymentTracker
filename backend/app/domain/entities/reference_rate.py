from dataclasses import dataclass
from datetime import date
from decimal import Decimal

@dataclass(slots=True)
class ReferenceRate:
    index:str
    currency:str
    rate:Decimal
    effective_date:date
