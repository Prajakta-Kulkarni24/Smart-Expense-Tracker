 const Expense = require("../models/Expense");

const getDashboard = async (req, res) => {
  try {
    const expenses = await Expense.find({ user: req.user.id });

    const totalExpenses = expenses.length;

    const totalAmount = expenses.reduce(
      (sum, expense) => sum + expense.amount,
      0
    );

    const categoryWise = {};

    expenses.forEach((expense) => {
      if (categoryWise[expense.category]) {
        categoryWise[expense.category] += expense.amount;
      } else {
        categoryWise[expense.category] = expense.amount;
      }
    });

    res.status(200).json({
      totalExpenses,
      totalAmount,
      categoryWise,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  getDashboard,
};