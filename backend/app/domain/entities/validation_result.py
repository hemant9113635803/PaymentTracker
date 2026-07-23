from dataclasses import dataclass, field

@dataclass(slots=True)
class ValidationResult:
    trade_id:str
    passed:bool=True
    status:str="PASS"
    rule_results:list[str]=field(default_factory=list)
    ai_summary:str=""
    confidence:float=1.0
