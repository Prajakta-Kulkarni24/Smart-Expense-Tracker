const Budget = require("../models/Budget");
const Expense = require("../models/Expense");

// Set Budget
const setBudget = async (req, res) => {
  try {
    const { amount } = req.body;

    let budget = await Budget.findOne({
      user: req.user.id,
    });

    if (budget) {
      budget.amount = amount;
      await budget.save();
    } else {
      budget = await Budget.create({
        user: req.user.id,
        amount,
      });
    }

    res.json(budget);

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Get Budget
const getBudget = async (req, res) => {
  try {
    const budget = await Budget.findOne({
      user: req.user.id,
    });

    const expenses = await Expense.find({
      user: req.user.id,
    });

    const spent = expenses.reduce(
      (sum, item) => sum + item.amount,
      0
    );

    const amount = budget ? budget.amount : 0;

    res.json({
      budget: amount,
      spent,
      remaining: amount - spent,
      percentage:
        amount > 0 ? (spent / amount) * 100 : 0,
    });

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  setBudget,
  getBudget,
};