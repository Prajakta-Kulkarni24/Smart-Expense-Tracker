const express = require("express");
const protect = require("../middleware/authMiddleware");
const { getFinancialHealth } = require("../controllers/financialHealthController");

const router = express.Router();

router.get("/", protect, getFinancialHealth);

module.exports = router;