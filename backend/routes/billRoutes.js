const express = require("express");
const protect = require("../middleware/authMiddleware");

const {
  addBill,
  getBills,
  updateBillStatus,
  deleteBill,
} = require("../controllers/billController");

const router = express.Router();

// Add Bill
router.post("/", protect, addBill);

// Get All Bills
router.get("/", protect, getBills);

// Toggle Bill Status (Pending ↔ Paid)
router.put("/:id", protect, updateBillStatus);

// Delete Bill
router.delete("/:id", protect, deleteBill);

module.exports = router;