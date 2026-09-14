import { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import api from "../services/api";
import "../styles/budget.css";

function Budget() {

  const [amount, setAmount] = useState("");

  const [budgetData, setBudgetData] = useState({
    budget: 0,
    spent: 0,
    remaining: 0,
    percentage: 0,
  });

  useEffect(() => {
    fetchBudget();
  }, []);

  const fetchBudget = async () => {
    try {
      const token = localStorage.getItem("token");

      const response = await api.get("/budget", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setBudgetData(response.data);

    } catch (error) {
      console.log(error);
    }
  };

  const handleSave = async () => {
    try {
      const token = localStorage.getItem("token");

      await api.post(
        "/budget",
        { amount },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("Budget Saved Successfully!");

      setAmount("");

      fetchBudget();

    } catch (error) {
      console.log(error);
    }
  };

  const progressColor =
    budgetData.percentage < 70
      ? "bg-success"
      : budgetData.percentage < 90
      ? "bg-warning"
      : "bg-danger";

  return (
  <>
    <Sidebar />

    <div className="budget-dashboard">

      <h2 className="budget-title">
        💰 Monthly Budget
      </h2>

      <div className="card budget-card">

        <div className="card-body">

          <h4 className="mb-4">
            Set Your Monthly Budget
          </h4>

          <input
            type="number"
            className="form-control mb-3"
            placeholder="Enter Monthly Budget"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />

          <button
            className="btn btn-primary w-100"
            onClick={handleSave}
          >
            Save Budget
          </button>

        </div>

      </div>

      <div className="row g-4 mt-3">

        <div className="col-md-4">
          <div className="card budget-summary-card bg-budget">
            <div className="card-body text-center">
              <div className="budget-icon">💳</div>
              <h5>Total Budget</h5>
              <h2>₹ {budgetData.budget}</h2>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card budget-summary-card bg-spent">
            <div className="card-body text-center">
              <div className="budget-icon">💸</div>
              <h5>Total Spent</h5>
              <h2>₹ {budgetData.spent}</h2>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card budget-summary-card bg-remaining">
            <div className="card-body text-center">
              <div className="budget-icon">🏦</div>
              <h5>Remaining</h5>
              <h2>₹ {budgetData.remaining}</h2>
            </div>
          </div>
        </div>

      </div>

      <div className="card budget-progress-card mt-4">

        <div className="card-body">

          <h4 className="mb-4">
            📊 Budget Usage
          </h4>

          <div
            className="progress"
            style={{ height: "28px" }}
          >

            <div
              className={`progress-bar ${progressColor}`}
              style={{
                width: `${Math.min(
                  budgetData.percentage,
                  100
                )}%`,
              }}
            >
              {budgetData.percentage.toFixed(1)}%
            </div>

          </div>

          <div className="text-center mt-4">

            {budgetData.percentage < 70 ? (
              <span className="badge bg-success fs-6">
                ✅ You are within budget
              </span>
            ) : budgetData.percentage < 90 ? (
              <span className="badge bg-warning text-dark fs-6">
                ⚠️ Approaching budget limit
              </span>
            ) : (
              <span className="badge bg-danger fs-6">
                🚨 Budget limit exceeded
              </span>
            )}

          </div>

        </div>

      </div>

    </div>

  </>
);

}

export default Budget;