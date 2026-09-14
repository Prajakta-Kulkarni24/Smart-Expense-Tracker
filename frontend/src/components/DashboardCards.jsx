import {
  FaWallet,
  FaMoneyBillWave,
  FaChartPie,
} from "react-icons/fa";

function DashboardCards({ data }) {
  return (
    <div className="row g-4 mb-4">

      <div className="col-md-4">
        <div className="dashboard-card expense-card">
          <FaWallet size={35} />
          <h6>Total Expenses</h6>
          <h2>{data.totalExpenses}</h2>
        </div>
      </div>

      <div className="col-md-4">
        <div className="dashboard-card amount-card">
          <FaMoneyBillWave size={35} />
          <h6>Total Amount</h6>
          <h2>₹ {data.totalAmount}</h2>
        </div>
      </div>

      <div className="col-md-4">
        <div className="dashboard-card category-card">
          <FaChartPie size={35} />
          <h6>Categories</h6>
          <h2>{Object.keys(data.categoryWise).length}</h2>
        </div>
      </div>

    </div>
  );
}

export default DashboardCards;