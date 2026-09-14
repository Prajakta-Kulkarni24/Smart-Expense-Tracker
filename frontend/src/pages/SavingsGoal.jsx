import { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import api from "../services/api";
import "../styles/savingsGoal.css";

function SavingsGoal() {
  const [goal, setGoal] = useState({
    goalName: "",
    targetAmount: "",
  });

  const [progress, setProgress] = useState(null);

  useEffect(() => {
    fetchGoal();
  }, []);

  const fetchGoal = async () => {
    try {
      const token = localStorage.getItem("token");

      const response = await api.get("/savings-goal", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (response.data) {
        setProgress(response.data);

        setGoal({
          goalName: response.data.goalName,
          targetAmount: response.data.targetAmount,
        });
      }
    } catch (error) {
      console.log(error);
    }
  };

  const handleSave = async () => {
    try {
      const token = localStorage.getItem("token");

      await api.post(
        "/savings-goal",
        goal,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("Goal Saved Successfully!");

      fetchGoal();

    } catch (error) {
      console.log(error);
    }
  };

  return (
  <>
    <Sidebar />

    <div className="savings-dashboard">

      <h2 className="savings-title">
        🎯 Savings Goal Tracker
      </h2>

      {/* Goal Input Card */}

      <div className="card savings-input-card">

        <div className="card-body">

          <h4 className="mb-4">
            Set Your Savings Goal
          </h4>

          <input
            className="form-control mb-3"
            placeholder="Goal Name"
            value={goal.goalName}
            onChange={(e) =>
              setGoal({
                ...goal,
                goalName: e.target.value,
              })
            }
          />

          <input
            type="number"
            className="form-control mb-3"
            placeholder="Target Amount"
            value={goal.targetAmount}
            onChange={(e) =>
              setGoal({
                ...goal,
                targetAmount: e.target.value,
              })
            }
          />

          <button
            className="btn btn-primary w-100"
            onClick={handleSave}
          >
            🎯 Save Goal
          </button>

        </div>

      </div>

      {progress && (

        <>

          {/* Summary Cards */}

          <div className="row g-4 mt-3">

            <div className="col-md-4">

              <div className="card savings-summary-card bg-goal">

                <div className="card-body text-center">

                  <div className="saving-icon">🎯</div>

                  <h5>Goal Amount</h5>

                  <h2>₹ {progress.targetAmount}</h2>

                </div>

              </div>

            </div>

            <div className="col-md-4">

              <div className="card savings-summary-card bg-saved">

                <div className="card-body text-center">

                  <div className="saving-icon">💰</div>

                  <h5>Current Savings</h5>

                  <h2>₹ {progress.savings}</h2>

                </div>

              </div>

            </div>

            <div className="col-md-4">

              <div className="card savings-summary-card bg-progress">

                <div className="card-body text-center">

                  <div className="saving-icon">📈</div>

                  <h5>Progress</h5>

                  <h2>{progress.percentage.toFixed(1)}%</h2>

                </div>

              </div>

            </div>

          </div>

          {/* Progress Card */}

          <div className="card savings-progress-card mt-4">

            <div className="card-body">

              <h4 className="mb-4">
                {progress.goalName}
              </h4>

              <div
                className="progress"
                style={{ height: "30px" }}
              >

                <div
                  className="progress-bar bg-success"
                  style={{
                    width: `${Math.min(progress.percentage, 100)}%`,
                  }}
                >
                  {progress.percentage.toFixed(1)}%
                </div>

              </div>

              {progress.percentage >= 100 ? (

                <div className="text-center mt-4">

                  <span className="badge bg-success fs-6">
                    🎉 Congratulations! Goal Achieved!
                  </span>

                </div>

              ) : (

                <div className="text-center mt-4">

                  <span className="badge bg-primary fs-6">
                    Keep Saving! You're almost there 🚀
                  </span>

                </div>

              )}

            </div>

          </div>

        </>

      )}

    </div>

  </>
);

}

export default SavingsGoal;