const { getAll, deleteOne } = require(".");
const Expense = require("../models/Expense");
const xlsx = require("xlsx");

//  @desc   Add Expense
//  @route  POST  /expense
//  @access Private - because it's for specific user
exports.addExpense = async (req, res, next) => {
  const userId = req.user._id;
  const { icon, category, amount, date } = req.body;

  const expense = await Expense.create({
    userId,
    icon,
    category,
    amount,
    date,
  });

  res.status(200).json(expense);
};

//  @desc   Middleware to set user id to body as a find object
exports.setFindObject = async (req, res, next) => {
  const findObject = { userId: req.user._id };

  req.findObject = findObject;

  next();
};

//  @desc   Return All Expense For Specific User
//  @route  GET  /expense
//  @access Private - because it's for specific user
exports.getAllExpense = getAll(Expense, "Expense");

exports.deleteExpense = deleteOne(Expense);

exports.downloadExpenseExcel = async (req, res, next) => {
  const userId = req.user._id;

  const expense = await Expense.find({ userId }).sort({ date: -1 });

  //  Prepare data for excel
  const data = expense.map((item) => ({
    Category: item.category,
    Amount: item.amount,
    Date: item.date,
  }));

  const workBook = xlsx.utils.book_new();
  const workSheet = xlsx.utils.json_to_sheet(data);
  xlsx.utils.book_append_sheet(workBook, workSheet, "Expense");
  xlsx.writeFile(workBook, "expense_details.xlsx");
  res.download("expense_details.xlsx");
};
