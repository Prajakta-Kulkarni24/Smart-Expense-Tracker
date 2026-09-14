import { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import api from "../services/api";
import "../styles/bills.css";

function Bills() {
  const [bills, setBills] = useState([]);

  const [billData, setBillData] = useState({
    title: "",
    amount: "",
    dueDate: "",
  });

  useEffect(() => {
    fetchBills();
  }, []);

  const fetchBills = async () => {
    try {
      const token = localStorage.getItem("token");

      const response = await api.get("/bills", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setBills(response.data);

    } catch (error) {
      console.log(error);
    }
  };

  const handleAddBill = async () => {
    try {
      const token = localStorage.getItem("token");

      await api.post(
        "/bills",
        billData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("Bill Added Successfully!");

      setBillData({
        title: "",
        amount: "",
        dueDate: "",
      });

      fetchBills();

    } catch (error) {
      console.log(error);
    }
  };

  const handleStatus = async (id) => {
    try {
      const token = localStorage.getItem("token");

      await api.put(
        `/bills/${id}`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      fetchBills();

    } catch (error) {
      console.log(error);
    }
  };

  const handleDelete = async (id) => {
    try {
      const token = localStorage.getItem("token");

      await api.delete(`/bills/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      fetchBills();

    } catch (error) {
      console.log(error);
    }
  };

  return (
  <>
    <Sidebar />

    <div className="bills-dashboard">

      <h2 className="bills-title">
        🔔 Bill Reminders
      </h2>

      {/* Add Bill Card */}

      <div className="card bill-input-card">

        <div className="card-body">

          <h4 className="mb-4">
            Add New Bill
          </h4>

          <input
            className="form-control mb-3"
            placeholder="Bill Title"
            value={billData.title}
            onChange={(e) =>
              setBillData({
                ...billData,
                title: e.target.value,
              })
            }
          />

          <input
            type="number"
            className="form-control mb-3"
            placeholder="Amount"
            value={billData.amount}
            onChange={(e) =>
              setBillData({
                ...billData,
                amount: e.target.value,
              })
            }
          />

          <input
            type="date"
            className="form-control mb-3"
            value={billData.dueDate}
            onChange={(e) =>
              setBillData({
                ...billData,
                dueDate: e.target.value,
              })
            }
          />

          <button
            className="btn btn-primary w-100"
            onClick={handleAddBill}
          >
            ➕ Add Bill
          </button>

        </div>

      </div>

      {/* Bills Table */}

      <div className="card bills-table-card mt-4">

        <div className="card-body">

          <h4 className="mb-4">
            📋 Upcoming Bills
          </h4>

          <div className="table-responsive">

            <table className="table align-middle">

              <thead>

                <tr>
                  <th>Bill</th>
                  <th>Amount</th>
                  <th>Due Date</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>

              </thead>

              <tbody>

                {bills.map((bill) => (

                  <tr key={bill._id}>

                    <td>{bill.title}</td>

                    <td>₹ {bill.amount}</td>

                    <td>
                      {new Date(
                        bill.dueDate
                      ).toLocaleDateString()}
                    </td>

                    <td>

                      <span
                        className={
                          bill.status === "Paid"
                            ? "badge bg-success"
                            : "badge bg-danger"
                        }
                      >
                        {bill.status}
                      </span>

                    </td>

                    <td>

                      <button
                        className="btn btn-warning btn-sm me-2"
                        onClick={() =>
                          handleStatus(bill._id)
                        }
                      >
                        Toggle
                      </button>

                      <button
                        className="btn btn-danger btn-sm"
                        onClick={() =>
                          handleDelete(bill._id)
                        }
                      >
                        Delete
                      </button>

                    </td>

                  </tr>

                ))}

              </tbody>

            </table>

          </div>

        </div>

      </div>

    </div>

  </>
);

}

export default Bills;