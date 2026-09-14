import { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import api from "../services/api";
import "../styles/finantialHealth.css";

function FinancialHealth() {
  const [data, setData] = useState({
    score: 0,
    status: "",
    totalIncome: 0,
    totalExpense: 0,
    balance: 0,
  });

  useEffect(() => {
    fetchHealth();
  }, []);

  const fetchHealth = async () => {
  try {
    const token = localStorage.getItem("token");

    const response = await api.get("/financial-health", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    console.log("Financial Health Response:", response.data);

    setData(response.data);

  } catch (error) {
    console.log("Error:", error);
    console.log("Response:", error.response?.data);
  }
};

  const progressColor =
    data.score >= 80
      ? "bg-success"
      : data.score >= 60
      ? "bg-warning"
      : "bg-danger";

  return (
  <>
    <Sidebar />

    <div className="health-dashboard">

      <h2 className="health-title">
        🏆 Financial Health
      </h2>

      {/* Summary Cards */}

      <div className="row g-4">

        <div className="col-md-4">

          <div className="card health-summary-card bg-income">

            <div className="card-body text-center">

              <div className="health-icon">💵</div>

              <h5>Total Income</h5>

              <h2>₹ {data.totalIncome}</h2>

            </div>

          </div>

        </div>

        <div className="col-md-4">

          <div className="card health-summary-card bg-expense">

            <div className="card-body text-center">

              <div className="health-icon">💸</div>

              <h5>Total Expense</h5>

              <h2>₹ {data.totalExpense}</h2>

            </div>

          </div>

        </div>

        <div className="col-md-4">

          <div className="card health-summary-card bg-savings">

            <div className="card-body text-center">

              <div className="health-icon">💰</div>

              <h5>Total Savings</h5>

              <h2>₹ {data.balance}</h2>

            </div>

          </div>

        </div>

      </div>

      {/* Financial Health Card */}

      <div className="card health-score-card mt-4">

        <div className="card-body">

          <h3 className="text-center mb-4">
            📊 Financial Health Score
          </h3>

          <div
            className="progress"
            style={{ height: "30px" }}
          >

            <div
              className={`progress-bar ${progressColor}`}
              style={{
                width: `${Math.min(data.score, 100)}%`,
              }}
            >
              {data.score}/100
            </div>

          </div>

          <div className="text-center mt-4">

            <h2>{data.status}</h2>

            {data.score >= 80 ? (

              <span className="badge bg-success fs-6">
                🌟 Excellent Financial Health
              </span>

            ) : data.score >= 60 ? (

              <span className="badge bg-warning text-dark fs-6">
                👍 Good, but there is room for improvement
              </span>

            ) : (

              <span className="badge bg-danger fs-6">
                ⚠️ Improve your spending habits
              </span>

            )}

          </div>

        </div>

      </div>

    </div>

  </>
);
}

export default FinancialHealth;