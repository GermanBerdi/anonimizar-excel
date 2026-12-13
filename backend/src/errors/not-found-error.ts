import * as models from "../models/models.js";

import BaseError from "./base-error.js";

class NotFoundError extends BaseError {
  constructor(message = "Resource not found", options?: ErrorOptions) {
    super(message, models.enums.HttpStatus.NOT_FOUND, options);
  }
}

export default NotFoundError;
