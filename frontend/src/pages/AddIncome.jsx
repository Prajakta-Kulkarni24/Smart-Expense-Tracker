import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import api from "../services/api";
import "../styles/AddIncome.css";

function AddIncome() {
  const navigate = useNavigate();

  const [income, setIncome] = useState({
    title: "",
    amount: "",
    category: "",
    date: "",
    description: "",
  });

  const handleChange = (e) => {
    setIncome({
      ...income,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const token = localStorage.getItem("token");

      await api.post("/income", income, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      alert("Income Added Successfully!");

      navigate("/income-history");

    } catch (error) {
      alert(error.response?.data?.message || "Failed to add income");
    }
  };

  return (
  <>
    <Sidebar />

    <div className="add-income-dashboard">

      <h2 className="add-income-title">
        💰 Add Income
      </h2>

      <div className="card add-income-card">

        <div className="card-body">

          <form onSubmit={handleSubmit}>

            <div className="mb-3">

              <label className="form-label">
                Income Title
              </label>

              <input
                className="form-control"
                placeholder="Enter Income Title"
                name="title"
                value={income.title}
                onChange={handleChange}
                required
              />

            </div>

            <div className="mb-3">

              <label className="form-label">
                Amount
              </label>

              <input
                type="number"
                className="form-control"
                placeholder="Enter Amount"
                name="amount"
                value={income.amount}
                onChange={handleChange}
                required
              />

            </div>

            <div className="mb-3">

              <label className="form-label">
                Category
              </label>

              <select
                className="form-select"
                name="category"
                value={income.category}
                onChange={handleChange}
                required
              >
                <option value="">Select Category</option>
                <option>Salary</option>
                <option>Freelancing</option>
                <option>Business</option>
                <option>Investment</option>
                <option>Scholarship</option>
                <option>Gift</option>
                <option>Other</option>
              </select>

            </div>

            <div className="mb-3">

              <label className="form-label">
                Date
              </label>

              <input
                type="date"
                className="form-control"
                name="date"
                value={income.date}
                onChange={handleChange}
              />

            </div>

            <div className="mb-4">

              <label className="form-label">
                Description
              </label>

              <textarea
                className="form-control"
                rows="4"
                placeholder="Enter Description"
                name="description"
                value={income.description}
                onChange={handleChange}
              />

            </div>

            <button
              className="btn btn-success w-100"
              type="submit"
            >
              💰 Add Income
            </button>

          </form>

        </div>

      </div>

    </div>

  </>
);

}

export default AddIncome;