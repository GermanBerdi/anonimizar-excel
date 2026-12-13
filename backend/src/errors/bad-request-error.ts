import * as models from "../models/models.js";

import BaseError from "./base-error.js";

class BadRequestError extends BaseError {
  constructor(message = "Bad request", options?: ErrorOptions) {
    super(message, models.enums.HttpStatus.BAD_REQUEST, options);
  }
}

export default BadRequestError;
