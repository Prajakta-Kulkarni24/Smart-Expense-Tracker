const SavingsGoal = require("../models/SavingsGoal");
const Income = require("../models/Income");
const Expense = require("../models/Expense");

// Create / Update Goal
const saveGoal = async (req, res) => {
  try {
    const { goalName, targetAmount } = req.body;

    let goal = await SavingsGoal.findOne({
      user: req.user.id,
    });

    if (goal) {
      goal.goalName = goalName;
      goal.targetAmount = targetAmount;
      await goal.save();
    } else {
      goal = await SavingsGoal.create({
        user: req.user.id,
        goalName,
        targetAmount,
      });
    }

    res.json(goal);

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Get Goal Progress
const getGoal = async (req, res) => {
  try {
    const goal = await SavingsGoal.findOne({
      user: req.user.id,
    });

    if (!goal) {
      return res.json(null);
    }

    const income = await Income.find({
      user: req.user.id,
    });

    const expenses = await Expense.find({
      user: req.user.id,
    });

    const totalIncome = income.reduce(
      (sum, item) => sum + item.amount,
      0
    );

    const totalExpense = expenses.reduce(
      (sum, item) => sum + item.amount,
      0
    );

    const savings = totalIncome - totalExpense;

    const percentage = Math.min(
      (savings / goal.targetAmount) * 100,
      100
    );

    res.json({
      goalName: goal.goalName,
      targetAmount: goal.targetAmount,
      savings,
      percentage,
    });

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  saveGoal,
  getGoal,
};