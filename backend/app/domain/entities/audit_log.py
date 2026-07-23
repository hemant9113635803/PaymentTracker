from dataclasses import dataclass
from datetime import datetime

@dataclass(slots=True)
class AuditLog:
    trade_id:str
    rule_name:str
    decision:str
    execution_ms:int
    timestamp:datetime
    prompt:str=""
    response:str=""
