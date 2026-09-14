
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");
const authRoutes = require("./routes/authRoutes");
const expenseRoutes = require("./routes/expenseRoutes");
const dashboardRoutes = require("./routes/dashboardRoutes");
const path = require("path");
require("dotenv").config();
const incomeRoutes = require("./routes/incomeRoutes");

const app = express();
const aiRoutes = require("./routes/aiRoutes");

const incomeDashboardRoutes = require("./routes/incomeDashboardRoutes");

const budgetRouts = require("./routes/budgetRoutes");

const financialHealthRoutes = require("./routes/financialHealthRoutes");

const billRoutes = require("./routes/billRoutes");

const savingsGoalRoutes = require("./routes/savingsGoalRoutes");

// Connect to MongoDB
connectDB();

app.use(cors());
app.use(express.json());

app.use("/api/auth",authRoutes);

app.use("/api/expenses",expenseRoutes);

app.use("/api/dashboard",dashboardRoutes);

app.use("/api/income", incomeRoutes);

app.use("/api/income-dashboard", incomeDashboardRoutes);

app.use("/api/budget", budgetRouts);

app.use("/api/financial-health", financialHealthRoutes);

app.use("/api/bills", billRoutes);

app.use("/api/savings-goal", savingsGoalRoutes);

console.log("AI Routes Loaded");

app.get("/test", (req, res) => {
  res.send("Test Route Working");
});
app.use("/api/ai",aiRoutes);


app.use("/uploads",express.static(path.join(__dirname, "uploads")));

app.get("/", (req, res) => {
  res.send("Smart Expense Tracker Backend is Running 🚀");
});

const PORT = process.env.PORT || 5000;


app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});