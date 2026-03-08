const { check } = require("express-validator");

const validator = require("../validator");
const User = require("../../models/User");
const ApiError = require("../../utils/ApiError");

exports.registerValidator = [
  check("fullName")
    .notEmpty()
    .withMessage("full name must be not empty")
    .isLength({ min: 3 })
    .withMessage("Too short User name"),

  check("email")
    .notEmpty()
    .withMessage("Email required")
    .isEmail()
    .withMessage("This isn't an email")
    .custom((val) =>
      User.findOne({ email: val }).then((user) => {
        if (user) {
          return Promise.reject(new ApiError("email already exists", 400));
        }
      })
    ),

  check("password")
    .notEmpty()
    .withMessage("password must be not empty")
    .isLength({ min: 8 })
    .withMessage("password must be at least 8 characters"),

  // .custom((val, { req }) => {
  //   if (val !== req.body.passwordConfirm) {
  //     throw new Error("Password Confirmation incorrect");
  //   }
  //   return true;
  // }),
  // check("passwordConfirm")
  //   .notEmpty()
  //   .withMessage("password confirmation is required"),

  // check("profileImage"),

  validator,
];

exports.loginValidator = [
  check("email")
    .notEmpty()
    .withMessage("Email required")
    .isEmail()
    .withMessage("This isn't an email"),

  check("password").notEmpty().withMessage("password must be not empty"),

  validator,
];
