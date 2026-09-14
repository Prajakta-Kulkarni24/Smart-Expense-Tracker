const express = require("express");
const protect = require("../middleware/authMiddleware");

const {
  addIncome,
  getIncome,
  deleteIncome,
} = require("../controllers/incomeController");

const router = express.Router();

router.post("/", protect, addIncome);
router.get("/", protect, getIncome);
router.delete("/:id", protect, deleteIncome);

module.exports = router;