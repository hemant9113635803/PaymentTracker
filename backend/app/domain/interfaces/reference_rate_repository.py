from abc import ABC,abstractmethod
from typing import Generic,TypeVar
T=TypeVar("T")
class Repository(Generic[T],ABC):
    @abstractmethod
    def find_by_id(self,id:str)->T|None:...
    @abstractmethod
    def save(self,obj:T)->None:...
