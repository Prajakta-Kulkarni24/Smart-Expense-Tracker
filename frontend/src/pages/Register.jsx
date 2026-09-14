import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../services/api";
import { toast } from "react-toastify";
import "../styles/Register.css";

function Register() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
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
const response = await api.post("/auth/register", formData);

localStorage.setItem("token", response.data.token);
localStorage.setItem(
  "user",
  JSON.stringify(response.data.user)
);
    } catch (err) {
      console.log(err.response);
      toast.error(err.response?.data?.message || "Registration Failed");
    }
  };

 return (
  <div className="register-page">

    <div className="card register-card">

      <div className="card-body">

        <div className="text-center">

          <div className="register-logo">
            💰
          </div>

          <h2 className="register-title mt-2">
            Smart Expense Tracker
          </h2>

          <p className="register-subtitle">
            Create your account to get started.
          </p>

        </div>

        <form onSubmit={handleSubmit}>

          <div className="mb-3">

            <label className="form-label">
              Full Name
            </label>

            <input
              className="form-control"
              type="text"
              name="name"
              placeholder="Enter your full name"
              onChange={handleChange}
              required
            />

          </div>

          <div className="mb-3">

            <label className="form-label">
              Email Address
            </label>

            <input
              className="form-control"
              type="email"
              name="email"
              placeholder="Enter your email"
              onChange={handleChange}
              required
            />

          </div>

          <div className="mb-4">

            <label className="form-label">
              Password
            </label>

            <input
              className="form-control"
              type="password"
              name="password"
              placeholder="Create a password"
              onChange={handleChange}
              required
            />

          </div>

          <button
            className="btn btn-success w-100 register-btn"
          >
            🚀 Create Account
          </button>

        </form>

        <div className="login-link">

          Already have an account?{" "}

          <Link to="/">
            Login
          </Link>

        </div>

      </div>

    </div>

  </div>
);
}

export default Register;