const Income = require("../models/Income");
const Expense = require("../models/Expense"); 
const Budget = require("../models/Budget");

const getIncomeDashboard = async (req, res) => {
  try {
    const income = await Income.find({ user: req.user.id });
    const expenses = await Expense.find({ user: req.user.id });

    console.log("Logged-in User ID:", req.user.id);
    console.log("Income Records:", income);
    console.log("Expense Records:", expenses);

    const budget = await Budget.findOne({ user: req.user.id });

    const totalIncome = income.reduce(
      (sum, item) => sum + item.amount,
      0
    );

    const totalExpense = expenses.reduce(
      (sum, item) => sum + item.amount,
      0
    );

    const balance = totalIncome - totalExpense;

    res.json({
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

module.exports = { getIncomeDashboard };