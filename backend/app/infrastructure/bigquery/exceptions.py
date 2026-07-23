"""
BigQuery custom exceptions.
"""

class BigQueryException(Exception):
    """Base exception for BigQuery errors."""

class BigQueryConnectionException(BigQueryException):
    pass

class QueryExecutionException(BigQueryException):
    pass

class DatasetNotFoundException(BigQueryException):
    pass

class TableNotFoundException(BigQueryException):
    pass

class AuthenticationException(BigQueryException):
    pass

class AuthorizationException(BigQueryException):
    pass

class TimeoutException(BigQueryException):
    pass

class InvalidConfigurationException(BigQueryException):
    pass
