const jwt = require("jsonwebtoken");

module.exports = ({ userId }) =>
  jwt.sign({ userId }, process.env.JWT_SECRET_KEY, {
    expiresIn: process.env.JWT_EXPIRE_TIME,
  });
