const Income = require("../models/Income");

// Add Income
const addIncome = async (req, res) => {
  try {
    const income = await Income.create({
      user: req.user.id,
      ...req.body,
    });

    res.status(201).json({
      message: "Income Added Successfully",
      income,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Get All Income
const getIncome = async (req, res) => {
  try {
    const income = await Income.find({
      user: req.user.id,
    }).sort({ date: -1 });

    res.json(income);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Delete Income
const deleteIncome = async (req, res) => {
  try {
    await Income.findByIdAndDelete(req.params.id);

    res.json({
      message: "Income Deleted Successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  addIncome,
  getIncome,
  deleteIncome,
}; 