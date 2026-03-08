const { getAll, deleteOne } = require(".");
const Income = require("../models/Income");
const xlsx = require("xlsx");

//  @desc   Add Income
//  @route  POST  /income
//  @access Private - because it's for specific user
exports.addIncome = async (req, res, next) => {
  const userId = req.user._id;
  const { icon, source, amount, date } = req.body;

  const income = await Income.create({ userId, icon, source, amount, date });

  res.status(200).json(income);
};

//  @desc   Middleware to set user id to body as a find object
exports.setFindObject = async (req, res, next) => {
  const findObject = { userId: req.user._id };

  req.findObject = findObject;

  next();
};

//  @desc   Return All Income For Specific User
//  @route  GET  /income
//  @access Private - because it's for specific user
exports.getAllIncome = getAll(Income, "Income");

exports.deleteIncome = deleteOne(Income);

exports.downloadIncomeExcel = async (req, res, next) => {
  const userId = req.user._id;

  const income = await Income.find({ userId }).sort({ date: -1 });

  //  Prepare data for excel
  const data = income.map((item) => ({
    Source: item.source,
    Amount: item.amount,
    Date: item.date,
  }));

  const workBook = xlsx.utils.book_new();
  const workSheet = xlsx.utils.json_to_sheet(data);
  xlsx.utils.book_append_sheet(workBook, workSheet, "Income");
  xlsx.writeFile(workBook, "income_details.xlsx");
  res.download("income_details.xlsx");
};
