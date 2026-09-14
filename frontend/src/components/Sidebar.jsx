import { Link, useNavigate, useLocation } from "react-router-dom";
import {
  FaHome,
  FaWallet,
  FaMoneyBillWave,
  FaChartLine,
  FaPiggyBank,
  FaHeartbeat,
  FaBell,
  FaPlusCircle,
  FaList,
  FaSignOutAlt,
  FaUser,
} from "react-icons/fa";

function Sidebar() {

  const location = useLocation() ;

  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <div className="sidebar">
     
     <div
     className="sidebar-logo">

      <h2>💰 Smart Expense </h2>
    <p>Track your finances</p>
    </div>
      <ul>

        <li>
          <Link to="/dashboard"

          className={location.pathname === "/dashboard" ?
         "active-link" : "" }  >
        
            <FaHome /> Dashboard
          </Link>
        </li>

        <li>
          <Link to="/income-dashboard"
          className={location.pathname === "/dashboard" ?
         "active-link" : "" }  >
        
            📊 Income vs Expense
          </Link>
        </li>

        <li>
          <Link to="/budget"
          className={location.pathname === "/dashboard" ?
         "active-link" : "" }  >
        
            💰 Monthly Budget
          </Link>
        </li>

        <li>
          <Link to="/bills"
          className={location.pathname === "/dashboard" ?
         "active-link" : "" }  >
        
            🔔 Bill Reminders
          </Link>
        </li>

        <li>
          <Link to="/savings-goal"
          className={location.pathname === "/dashboard" ?
         "active-link" : "" }  >
        
            🎯 Savings Goal
          </Link>
        </li>

        <li>
          <Link to="/financial-health"
          className={location.pathname === "/dashboard" ?
         "active-link" : "" }  >
        
            🏆 Financial Health
          </Link>
        </li>

        <li>
          <Link to="/add-income"
          className={location.pathname === "/dashboard" ?
         "active-link" : "" }  >
        
            💰 Add Income
          </Link>
        </li>

        <li>
          <Link to="/income-history"
          className={location.pathname === "/dashboard" ?
         "active-link" : "" }  >
        
            📋 Income History
          </Link>
        </li>

        <li>
          <Link to="/add-expense"
          className={location.pathname === "/dashboard" ?
         "active-link" : "" }  >
        
            <FaPlusCircle /> Add Expense
          </Link>
        </li>

        <li>
          <Link to="/dashboard"
          className={location.pathname === "/dashboard" ?
         "active-link" : "" }  >
        
            <FaList /> Expenses
          </Link>
        </li>

        <li>
          <Link to="/profile"
          className={location.pathname === "/dashboard" ?
         "active-link" : "" }  >
        
            <FaUser /> Profile
          </Link>
        </li>

      </ul>

      <div className="logout-btn">
        <button onClick={handleLogout}>
          <FaSignOutAlt /> Logout
        </button>
      </div>

    </div>
  );
}

export default Sidebar;