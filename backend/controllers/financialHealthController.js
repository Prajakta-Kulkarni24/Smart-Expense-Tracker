const Income = require("../models/Income");
const Expense = require("../models/Expense");
const Budget = require("../models/Budget");

const getFinancialHealth = async (req, res) => {
  try {
    const income = await Income.find({ user: req.user.id });
    const expenses = await Expense.find({ user: req.user.id });

    console.log("User :", req.user);
    console.log("Income:", income);
    console.log("Expenses:", expenses);
    const budget = await Budget.findOne({ user: req.user.id });

    const totalIncome = income.reduce((sum, i) => sum + i.amount, 0);
    const totalExpense = expenses.reduce((sum, e) => sum + e.amount, 0);

    const balance = totalIncome - totalExpense;

    let score = 100;

    if (budget && totalExpense > budget.amount)
      score -= 30;

    if (balance < 0)
      score -= 40;

    if (totalIncome === 0)
      score = 0;

    let status = "Excellent";

    if (score < 80)
      status = "Good";

    if (score < 60)
      status = "Needs Improvement";

    res.json({
      score,
      status,
      totalIncome,
      totalExpense,
      balance,
    });

  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = { getFinancialHealth };