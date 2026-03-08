const router = require("express").Router();

const { getDashboard } = require("../controllers/dashboard");
const { protect } = require("../middleware/auth");

router.get("/", protect, getDashboard);

module.exports = router;
