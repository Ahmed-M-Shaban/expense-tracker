const { check } = require("express-validator");

const validator = require("../validator");

exports.addExpenseValidator = [
  check("category").notEmpty().withMessage("category must be not empty"),

  check("amount")
    .notEmpty()
    .withMessage("amount is required")
    .isFloat({ min: 0, max: 1000000 })
    .withMessage("amount must be a number between 0 and 1M"),

  check("date")
    .notEmpty()
    .withMessage("date must be not empty")
    .custom((val, { req }) => {
      req.body.data = new Date(val);
      return true;
    }),

  validator,
];

exports.deleteExpenseValidator = [
  check("id")
    .notEmpty()
    .withMessage("source must be not empty")
    .isMongoId()
    .withMessage("this isn't a mongo id."),

  validator,
];
