import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import Sidebar from "../components/Sidebar";
import "../styles/AddExpense.css";

function AddExpense() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: "",
    amount: "",
    category: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const token = localStorage.getItem("token");

      await api.post("/expenses", formData, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      alert("Expense Added Successfully!");

      navigate("/dashboard");
    } catch (err) {
  console.log(err.response);
  alert(err.response?.data?.message || "Error adding expense");
}
  };

  return (
  <>
    <Sidebar />

    <div className="add-expense-dashboard">

      <h2 className="add-expense-title">
        💸 Add Expense
      </h2>

      <div className="card add-expense-card">

        <div className="card-body">

          <form onSubmit={handleSubmit}>

            <div className="mb-3">

              <label className="form-label">
                Expense Title
              </label>

              <input
                className="form-control"
                type="text"
                name="title"
                placeholder="Enter Expense Title"
                value={formData.title}
                onChange={handleChange}
                required
              />

            </div>

            <div className="mb-3">

              <label className="form-label">
                Amount
              </label>

              <input
                className="form-control"
                type="number"
                name="amount"
                placeholder="Enter Amount"
                value={formData.amount}
                onChange={handleChange}
                required
              />

            </div>

            <div className="mb-4">

              <label className="form-label">
                Category
              </label>

              <input
                className="form-control"
                type="text"
                name="category"
                placeholder="Enter Category"
                value={formData.category}
                onChange={handleChange}
                required
              />

            </div>

            <button
              className="btn btn-primary w-100"
              type="submit"
            >
              💸 Add Expense
            </button>

          </form>

        </div>

      </div>

    </div>

  </>
);

}

export default AddExpense;