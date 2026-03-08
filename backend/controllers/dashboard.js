const Income = require("../models/Income");
const Expense = require("../models/Expense");

exports.getDashboard = async (req, res, next) => {
  const userId = req.user._id;

  //  total incomes & expenses
  const totalIncome = await Income.aggregate([
    { $match: { userId } },
    { $group: { _id: null, total: { $sum: "$amount" } } },
  ]);

  const totalExpense = await Expense.aggregate([
    { $match: { userId } },
    { $group: { _id: null, total: { $sum: "$amount" } } },
  ]);

  //  get last 60 days income transactions
  const last60DaysIncomeTransactions = await Income.find({
    userId,
    date: { $gte: new Date(Date.now() - 60 * 24 * 60 * 60 * 1000) },
  }).sort({ date: -1 });

  //  get total income for last 60 days
  const last60DaysIncome = last60DaysIncomeTransactions.reduce(
    (prev, curr) => prev + curr.amount,
    0
  );

  //  get last 30 days expense transactions
  const last30DaysExpenseTransactions = await Expense.find({
    userId,
    date: { $gte: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000) },
  }).sort({ date: -1 });

  //  get total Expense for last 30 days
  const last30DaysExpense = last30DaysExpenseTransactions.reduce(
    (prev, curr) => prev + curr.amount,
    0
  );

  //  last 5 transactions
  const lastTransactions = [
    ...(await Income.find({ userId }).sort({ date: -1 }).limit(5)).map(
      (income) => ({ ...income.toObject(), type: "income" })
    ),

    ...(await Expense.find({ userId }).sort({ date: -1 }).limit(5)).map(
      (expense) => ({ ...expense.toObject(), type: "expense" })
    ),
  ].sort((a, b) => b.date - a.date);

  const totalBalance =
    (totalIncome[0]?.total || 0) - (totalExpense[0]?.total || 0);

  //  final response
  res.status(200).json({
    totalBalance,
    totalIncome: totalIncome[0]?.total || 0,
    totalExpense: totalExpense[0]?.total || 0,
    last60DaysIncome: {
      total: last60DaysIncome,
      transactions: last60DaysIncomeTransactions,
    },
    last30DaysExpense: {
      total: last30DaysExpense,
      transactions: last30DaysExpenseTransactions,
    },
    recentTransactions: lastTransactions,
  });
};
