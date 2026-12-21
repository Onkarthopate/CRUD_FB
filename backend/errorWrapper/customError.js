class CustomerError extends Error {
  constructor(statusCode, message) {
    super(message);
    this.statusCode = statusCode;
    this.success = false;
    this.name = "CustomerError";

    Error.captureStackTrace(this, this.constructor);
  }
}

export default CustomerError;
