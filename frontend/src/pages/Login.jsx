 import { useState } from "react";
 import api from "../services/api";
 import { toast } from "react-toastify";
 import { Link, useNavigate } from "react-router-dom";
 import "../styles/Login.css";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  
  const navigate = useNavigate( );

  const handleSubmit =async (e) => {
    e.preventDefault();
    
    try {
      const response = await api.post("/auth/login", {
        email,
         password ,
      });
      localStorage.setItem("token",response.data.token);

      localStorage.setItem("user", JSON.stringify(response.data));

      toast.success("Login Successfull!");
      setTimeout(() => {
        navigate("/dashboard");
    }, 1000);
  }
     catch(error) 
     { toast.error (
      error.response?.data?.message || "Login Failed"
     );

     }
  };

  return (
  <div className="login-page">

    <div className="card login-card">

      <div className="card-body">

        <div className="text-center">

          <div className="login-logo">
            💰
          </div>

          <h2 className="login-title mt-2">
            Smart Expense Tracker
          </h2>

          <p className="login-subtitle">
            Welcome Back! Login to continue.
          </p>

        </div>

        <form onSubmit={handleSubmit}>

          <div className="mb-3">

            <label className="form-label">
              Email Address
            </label>

            <input
              type="email"
              className="form-control"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

          </div>

          <div className="mb-4">

            <label className="form-label">
              Password
            </label>

            <input
              type="password"
              className="form-control"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

          </div>

          <button
            type="submit"
            className="btn btn-primary w-100 login-btn"
          >
            🔐 Login
          </button>

        </form>

        <div className="register-link">

          Don't have an account?{" "}

          <Link to="/register">
            Register
          </Link>

        </div>

      </div>

    </div>

  </div>
);

}

export default Login;