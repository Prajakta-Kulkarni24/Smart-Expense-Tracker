import { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import api from "../services/api";
import "../styles/IncomeHistory.css"; 

function IncomeHistory() {

  const [income, setIncome] = useState([]);

  useEffect(() => {
    fetchIncome();
  }, []);

  const fetchIncome = async () => {
    try {
      const token = localStorage.getItem("token");

      const response = await api.get("/income", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setIncome(response.data);

    } catch (error) {
      console.log(error);
    }
  };

  const handleDelete = async (id) => {
    try {
      const token = localStorage.getItem("token");

      await api.delete(`/income/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setIncome(income.filter(item => item._id !== id));

      alert("Income Deleted Successfully!");

    } catch (error) {
      console.log(error);
    }
  };

return (
  <>
    <Sidebar />

    <div className="income-history-dashboard">

      <h2 className="income-history-title">
        💰 Income History
      </h2>

      <div className="card income-history-card">

        <div className="card-body">

          <h4 className="mb-4">
            📋 Income Records
          </h4>

          <div className="table-responsive">

            <table className="table align-middle">

              <thead>

                <tr>
                  <th>Title</th>
                  <th>Category</th>
                  <th>Amount</th>
                  <th>Date</th>
                  <th>Action</th>
                </tr>

              </thead>

              <tbody>

                {income.length > 0 ? (

                  income.map((item) => (

                    <tr key={item._id}>

                      <td>{item.title}</td>

                      <td>
                        <span className="badge bg-primary">
                          {item.category}
                        </span>
                      </td>

                      <td className="fw-bold text-success">
                        ₹ {item.amount}
                      </td>

                      <td>
                        {new Date(item.date).toLocaleDateString()}
                      </td>

                      <td>

                        <button
                          className="btn btn-danger btn-sm"
                          onClick={() =>
                            handleDelete(item._id)
                          }
                        >
                          🗑 Delete
                        </button>

                      </td>

                    </tr>

                  ))

                ) : (

                  <tr>

                    <td
                      colSpan="5"
                      className="text-center py-5"
                    >
                      No Income Records Found
                    </td>

                  </tr>

                )}

              </tbody>

            </table>

          </div>

        </div>

      </div>

    </div>

  </>
);  

}

export default IncomeHistory;