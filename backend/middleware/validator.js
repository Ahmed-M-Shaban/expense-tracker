const { validationResult } = require("express-validator");
const ApiError = require("../utils/ApiError");

const validator = (req, res, next) => {
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    const error = errors.array()[0];
    let [message, statusCode] = error.msg.split("::");

    message = message || error.msg;
    statusCode = statusCode || 400;

    return next(new ApiError(message, Number(statusCode)));
  }

  next();
};

module.exports = validator;
