const express = require("express");
const protect = require("../middleware/authMiddleware");

const {
  saveGoal,
  getGoal,
} = require("../controllers/savingsGoalController");

const router = express.Router();

router.post("/", protect, saveGoal);
router.get("/", protect, getGoal);

module.exports = router;