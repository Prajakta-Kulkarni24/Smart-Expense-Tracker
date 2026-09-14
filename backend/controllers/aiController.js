const Expense = require("../models/Expense");

const getAIInsights = async (req, res) => {
  try {
    const expenses = await Expense.find({
      user: req.user.id,
    });
    
console.log("Logged in User ID", req.user.id);
console.log("Expenses:", expenses);
console.log("Expenses Found", expenses.length);

    if (expenses.length === 0) {
      return res.json({
        insights: [
          "No expenses found. Start adding expenses!"
        ],
      });
    }

    let total = 0;
    const categoryTotals = {};

    expenses.forEach((expense) => {
      total += expense.amount;

      categoryTotals[expense.category] =
        (categoryTotals[expense.category] || 0) +
        expense.amount;
    });

    const highestCategory = Object.keys(categoryTotals).reduce(
      (a, b) =>
        categoryTotals[a] > categoryTotals[b] ? a : b
    );

    const insights = [
      `You have spent ₹${total.toFixed(2)} in total.`,
      `Your highest spending category is ${highestCategory}.`,
      `${highestCategory} expenses are ₹${categoryTotals[
        highestCategory
      ].toFixed(2)}.`,
    ];
    console.log(expenses);
    console.log(insights);
    res.json({
      insights,
    });

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = { getAIInsights, };