const express = require("express");
const protect = require("../middleware/authMiddleware");
const {
  getIncomeDashboard,
} = require("../controllers/incomeDashboardController");

const router = express.Router();

router.get("/", protect, getIncomeDashboard);

module.exports = router;