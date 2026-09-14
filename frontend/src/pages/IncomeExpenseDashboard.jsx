import { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import api from "../services/api";
import IncomeExpenseChart from "../components/IncomeExpenseChart";
import "../styles/incomeDashboard.css";

function IncomeExpenseDashboard() {
  const [data, setData] = useState({
    totalIncome: 0,
    totalExpense: 0,
    balance: 0,
  });

  useEffect(() => {
    fetchDashboard();
  }, []);

  const fetchDashboard = async () => {
    try {
      const token = localStorage.getItem("token");

      const response = await api.get("/income-dashboard", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setData(response.data);

    } catch (error) {
      console.log(error);
    }
  };
return (
  <>
    <Sidebar />

    <div className="income-dashboard">

      <h2 className="income-title">
        📊 Income vs Expense Dashboard
      </h2>

      {/* Summary Cards */}

      <div className="row g-4">

        <div className="col-lg-4 col-md-6">
          <div className="card income-card bg-income">
            <div className="card-body text-center">
              <div className="income-icon">💰</div>
              <h5>Total Income</h5>
              <h2>₹ {data.totalIncome}</h2>
            </div>
          </div>
        </div>

        <div className="col-lg-4 col-md-6">
          <div className="card income-card bg-expense">
            <div className="card-body text-center">
              <div className="income-icon">💸</div>
              <h5>Total Expense</h5>
              <h2>₹ {data.totalExpense}</h2>
            </div>
          </div>
        </div>

        <div className="col-lg-4 col-md-12">
          <div className="card income-card bg-balance">
            <div className="card-body text-center">
              <div className="income-icon">🏦</div>
              <h5>Current Balance</h5>
              <h2>₹ {data.balance}</h2>
            </div>
          </div>
        </div>

      </div>

      {/* Chart */}

      <div className="card income-chart-card mt-5">

        <div className="card-body">

          <h4 className="fw-bold mb-4">
            📈 Income vs Expense Comparison
          </h4>

          <IncomeExpenseChart
            income={data.totalIncome}
            expense={data.totalExpense}
          />

        </div>

      </div>

    </div>

  </>
);
  
}

export default IncomeExpenseDashboard;