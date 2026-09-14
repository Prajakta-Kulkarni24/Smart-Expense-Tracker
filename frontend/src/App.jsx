import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import IncomeExpenseDashboard from "./pages/IncomeExpenseDashboard";
import Budget from "./pages/Budget";
import Bills from "./pages/Bills";
import SavingsGoal from "./pages/SavingsGoal";
import FinancialHealth from "./pages/FinancialHealth";
import AddIncome from "./pages/AddIncome";
import IncomeHistory from "./pages/IncomeHistory";
import AddExpense from "./pages/AddExpense";
import EditExpense from "./pages/EditExpense";
import Profile from "./pages/Profile";
import NotFound from "./pages/NotFound";



function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/income-dashboard" element={<IncomeExpenseDashboard />} />
        <Route path="/budget" element={<Budget />} />
        <Route path="/bills" element={<Bills />} />
        <Route path="/savings-goal" element={<SavingsGoal />} />
        <Route path="/financial-health" element={<FinancialHealth /> } />
        <Route path="/add-income" element={<AddIncome />} />
        <Route path="/income-history" element={<IncomeHistory />} />
        <Route path="/add-expense" element={<AddExpense />} />
        <Route path="/edit-expense" element={<EditExpense />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="*" element={<NotFound />} />
        
        
      </Routes>
    </BrowserRouter>
  );
}

export default App;