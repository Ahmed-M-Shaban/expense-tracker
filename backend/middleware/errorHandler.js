const { logEvents } = require("./logger");
const ApiError = require("../utils/ApiError");
const errorForDev = (err, res) => {
  return res.status(err.statusCode).json({
    status: err.status,
    error: err,
    message: err.message,
    stack: err.stack,
  });
};

const errorForProd = (err, res) => {
  return res.status(err.statusCode).json({
    status: err.status,
    message: err.message,
  });
};

const handleJwtInvalidSignature = () =>
  new ApiError("something went wrong, please login again...", 403);

const handleJwtExpired = () =>
  new ApiError("your session has expired, please login agin...", 403);

const errorHandler = (err, req, res, next) => {
  err.status = err.status || "error";
  err.statusCode = err.statusCode || 500;

  logEvents(
    `${err.name}: ${err.message}\t${req.method}\t${req.url}\t${req.headers.origin}`,
    "errLog.log"
  );

  if (process.env.NODE_ENV === "development") {
    if (err.name === "JsonWebTokenError") {
      err = handleJwtInvalidSignature();
    }

    if (err.name === "TokenExpiredError") {
      err = handleJwtExpired();
    }

    errorForDev(err, res);
  } else {
    if (err.name === "JsonWebTokenError") {
      err = handleJwtInvalidSignature();
    }

    if (err.name === "TokenExpiredError") {
      err = handleJwtExpired();
    }

    errorForProd(err, res);
  }
};

module.exports = errorHandler;
