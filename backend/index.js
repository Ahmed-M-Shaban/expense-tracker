const path = require("path");

require("dotenv").config();
require("express-async-errors");

const cors = require("cors");
const morgan = require("morgan");
const express = require("express");
const mongoose = require("mongoose");
const compression = require("compression");

const mountRoutes = require("./routes");
const ApiError = require("./utils/ApiError");
const dbConnection = require("./config/database");
const corsOptions = require("./config/corsOptions");
const errorHandler = require("./middleware/errorHandler");
const { logger, logEvents } = require("./middleware/logger");
const cookieParser = require("cookie-parser");
const multer = require("multer");

const app = express();
const PORT = process.env.PORT || 5000;

dbConnection();

if (
  process.env.NODE_ENV === "development" ||
  process.env.NODE_ENV === "production"
) {
  app.use(morgan("dev"));
  console.log(`mode: ${process.env.NODE_ENV}`);
}

app.use(logger);
app.use(cors(corsOptions));
app.options("*", cors());
app.use(cookieParser());
app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));
app.use(express.static("uploads"));
app.use(compression());
app.use(express.json());

mountRoutes(app);

app.all("*", (req, res) => {
  res.status(404);
  if (req.accepts("html")) {
    res.sendFile(path.join(__dirname, "views", "404.html"));
  } else if (req.accepts("json")) {
    res.json({ message: "404 Not Found" });
  } else {
    res.type("txt").send("404 Not Found");
  }
});

app.use(errorHandler);

let server;

mongoose.connection.once("open", () => {
  console.log("Connected to database successfully");
  server = app.listen(PORT, () =>
    console.log(`Server is listening on port ${PORT}`)
  );
});

mongoose.connection.on("error", (err) => {
  console.log(err);
  logEvents(
    `${err.no}: ${err.code}\t${err.syscall}\t${err.hostname}`,
    "mongoErrorLog.log"
  );
});

process.on("unhandledRejection", (err) => {
  console.error(`Unhandled Rejection errors: ${err.name} | ${err.message}`);
  if (server) {
    server.close(() => {
      console.log("Shutting down...");
      process.exit(1);
    });
  } else {
    console.log("Server not initialized. Exiting directly...");
    process.exit(1);
  }
});

// console.log(require("crypto").randomBytes(64).toString("hex"));
