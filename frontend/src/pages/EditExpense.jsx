import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import api from "../services/api";
import Sidebar from "../components/Sidebar";

function EditExpense() {
  const location = useLocation();
  const navigate = useNavigate();

  const expense = location.state;

  const [formData, setFormData] = useState({
    title: expense.title,
    amount: expense.amount,
    category: expense.category,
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

      await api.put(
        `/expenses/${expense._id}`,
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("Expense Updated Successfully!");

      navigate("/dashboard");
    } catch (err) {
      console.log(err);
      alert("Error Updating Expense");
    }
  };

  return (
    <>
      <Sidebar />

      <div
        className="container"
        style={{ marginLeft: "260px", paddingTop: "30px" }}
      >
        <h2>Edit Expense</h2>

        <form onSubmit={handleSubmit}>
          <input
            className="form-control mb-3"
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
          />

          <input
            className="form-control mb-3"
            type="number"
            name="amount"
            value={formData.amount}
            onChange={handleChange}
          />

          <input
            className="form-control mb-3"
            type="text"
            name="category"
            value={formData.category}
            onChange={handleChange}
          />

          <button className="btn btn-success">
            Update Expense
          </button>
        </form>
      </div>
    </>
  );
}

export default EditExpense;