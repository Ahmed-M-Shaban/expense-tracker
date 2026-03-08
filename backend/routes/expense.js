const router = require("express").Router();

const { protect } = require("../middleware/auth");
const {
  addExpense,
  setFindObject,
  getAllExpense,
  downloadExpenseExcel,
  deleteExpense,
} = require("../controllers/expense");
const {
  addExpenseValidator,
  deleteExpenseValidator,
} = require("../middleware/validators/expense");

router.use(protect);

router
  .route("/")
  .post(addExpenseValidator, addExpense)
  .get(setFindObject, getAllExpense);

router
  .route("/:id")
  .delete(deleteExpenseValidator, setFindObject, deleteExpense);

router.get("/downloadexcel", downloadExpenseExcel);

module.exports = router;
