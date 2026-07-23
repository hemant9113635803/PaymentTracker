class PaymentAgentException(Exception):
    pass
class ValidationException(PaymentAgentException):
    pass
class RepositoryException(PaymentAgentException):
    pass
