const fs = require("fs");
const path = require("path");

const jwt = require("jsonwebtoken");

const User = require("../models/User");
const ApiError = require("../utils/ApiError");
const generateToken = require("../utils/generateToken");
const generateRefreshToken = require("../utils/generateRefreshToken");
const { uploadSingleImage } = require("../middleware/uploadImage");
const sharp = require("sharp");

exports.uploadProfileImage = uploadSingleImage("profileImage");

const resizeImageAndSave = async (req) => {
  if (!req.file) return undefined;

  const fileName = `user-${Date.now()}.jpeg`;
  const folderPath = path.join("uploads", "users");

  // Ensure folder exists
  if (!fs.existsSync(folderPath)) {
    fs.mkdirSync(folderPath, { recursive: true });
  }

  if (req.file) {
    await sharp(req.file.buffer)
      // .resize()
      .toFormat("jpeg")
      .jpeg({ quality: 40 })
      .toFile(`uploads/${"users"}/${fileName}`);

    req.body.profileImage = fileName;
  }

  return fileName;
};

//  @desc   Register
//  @route  POST  /auth/register
//  @access Public - create new account
exports.register = async (req, res, next) => {
  const { fullName, email, password, profileImage } = req.body;

  const user = await User.create({
    fullName,
    email,
    password,
    profileImage,
  });

  const imageName = await resizeImageAndSave(req, next);

  user.profileImage = imageName;

  await user.save();

  const { password: pass, ...userInfo } = user._doc;

  const token = generateToken({ userId: user._id });

  const refreshToken = generateRefreshToken({ userId: user._id });

  res.cookie("jwt", refreshToken, {
    httpOnly: true, //  accissable only by web server
    secure: true, //  https
    sameSite: "none", //  cross-site cookie
    maxAge: 7 * 24 * 60 * 60 * 1000, // cookie expiry: set to match rT
  });

  res.status(201).json({ id: userInfo._id, user: userInfo, token });
};

//  @desc   Login
//  @route  POST  /auth/login
//  @access Public - user login endpoint
exports.login = async (req, res, next) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email });

  if (!user || !(await user.comparePassword(password))) {
    return next(new ApiError("Incorrect email or password", 401));
  }

  const { password: pass, ...userInfo } = user._doc;

  const token = generateToken({ userId: user._id });

  const refreshToken = generateRefreshToken({ userId: user._id });

  res.cookie("jwt", refreshToken, {
    httpOnly: true, //  accissable only by web server
    secure: true, //  https
    sameSite: "none", //  cross-site cookie
    maxAge: 7 * 24 * 60 * 60 * 1000, // cookie expired in 7 days.
  });

  res.status(200).json({ id: userInfo._id, user: userInfo, token });
};

//  @desc   Get User Info
//  @route  Get  /auth/get-user-info
//  @access Private - because it's access user info
exports.getUserInfo = async (req, res, next) => {
  const user = await User.findById(req.user._id).select("-password");

  if (!user) {
    return next(new ApiError("Your account didn't found", 404));
  }

  res.status(200).json(user);
};

//  @desc   Refresh
//  @route  Get  /auth/refresh
//  @access Public - because access token has expired
exports.refresh = async (req, res, next) => {
  const cookies = req.cookies;

  if (!cookies?.jwt) {
    return next(new ApiError("Unauthorized", 403));
  }

  const refreshToken = cookies.jwt;

  jwt.verify(
    refreshToken,
    process.env.REFRESH_TOKEN_SECRET,
    async (err, decoded) => {
      if (err) {
        return res
          .status(403)
          .json({ message: "Something went wrong, login again please." });
      }

      const foundUser = await User.findById(decoded.userId);

      if (!foundUser) {
        res.clearCookie("jwt", {
          httpOnly: true,
          secure: true,
          sameSite: "none",
        });

        return res
          .status(403)
          .json({ message: "Sorry, your account has been deleted." });
      }

      const { password, ...userInfo } = foundUser._doc;

      const token = generateToken({ userId: foundUser._id, userInfo });

      return res.json({ token });
    }
  );
};

//  @desc   Logout
//  @route  POST  /auth/logout
//  @access Public - just to clear the cookie if exists
exports.logout = async (req, res, next) => {
  const cookies = req.cookies;
  if (!cookies?.jwt) {
    return res.sendStatus(204); // No Content
  }

  res.clearCookie("jwt", {
    httpOnly: true,
    secure: true,
    sameSite: "none",
  });

  res.json({ message: "Cookie cleared" });
};
