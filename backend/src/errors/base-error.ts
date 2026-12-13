import * as models from "../models/models.js";

class BaseError extends Error {
  public readonly name: string;
  public readonly statusCode: models.enums.HttpStatus;

  constructor(message: string, statusCode = models.enums.HttpStatus.INTERNAL_SERVER_ERROR, options?: ErrorOptions) {
    super(message, options);
    this.name = this.constructor.name;
    this.statusCode = statusCode;

    if (Error.captureStackTrace) {
      Error.captureStackTrace(this, this.constructor);
    }
  }
}

export default BaseError;
