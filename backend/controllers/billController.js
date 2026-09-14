const Bill = require("../models/Bill");

// Add Bill
const addBill = async (req, res) => {
  try {
    const bill = await Bill.create({
      user: req.user.id,
      ...req.body,
    });

    res.status(201).json({
      message: "Bill Added Successfully",
      bill,
    });

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Get Bills
const getBills = async (req, res) => {
  try {
    const bills = await Bill.find({
      user: req.user.id,
    }).sort({ dueDate: 1 });

    res.json(bills);

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Update Bill Status
const updateBillStatus = async (req, res) => {
  try {
    const bill = await Bill.findOne({
      _id: req.params.id,
      user: req.user.id,
    });

    if (!bill) {
      return res.status(404).json({
        message: "Bill not found",
      });
    }

    bill.status =
      bill.status === "Pending" ? "Paid" : "Pending";

    await bill.save();

    res.json(bill);

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Delete Bill
const deleteBill = async (req, res) => {
  try {
    await Bill.findByIdAndDelete(req.params.id);

    res.json({
      message: "Bill Deleted Successfully",
    });

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  addBill,
  getBills,
  updateBillStatus,
  deleteBill,
};