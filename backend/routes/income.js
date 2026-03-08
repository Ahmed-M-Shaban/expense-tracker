const router = require("express").Router();

const { protect } = require("../middleware/auth");
const {
  addIncome,
  setFindObject,
  getAllIncome,
  downloadIncomeExcel,
  deleteIncome,
} = require("../controllers/income");
const {
  addIncomeValidator,
  deleteIncomeValidator,
} = require("../middleware/validators/income");

router.use(protect);

router
  .route("/")
  .post(addIncomeValidator, addIncome)
  .get(setFindObject, getAllIncome);

router.route("/:id").delete(deleteIncomeValidator, setFindObject, deleteIncome);

router.get("/downloadexcel", downloadIncomeExcel);

module.exports = router;
