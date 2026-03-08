const {
  register,
  login,
  getUserInfo,
  refresh,
  logout,
  uploadProfileImage,
} = require("../controllers/auth");
const { protect } = require("../middleware/auth");
const {
  registerValidator,
  loginValidator,
} = require("../middleware/validators/auth");
const loginLimiter = require("../middleware/loginLimiter");

const router = require("express").Router();

router.post("/register", uploadProfileImage, registerValidator, register);
router.post("/login", loginLimiter, loginValidator, login);
router.get("/get-user-info", protect, getUserInfo);

router.get("/refresh", refresh);
router.post("/logout", logout);

module.exports = router;
