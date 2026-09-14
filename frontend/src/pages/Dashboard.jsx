import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import Sidebar from "../components/Sidebar";
import "../styles/dashboard.css";
import "../styles/sidebar.css";
import ExpensePieChart from "../components/ExpensePieChart";
import ExpenseBarChart from "../components/ExpenseBarChart";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import * as XLSX from "xlsx";
import { saveAs } from "file-saver";
import { FaWallet, FaMoneyBillWave, FaChartPie, } from "react-icons/fa";
import DashboardHeader from "../components/DashboardHeader";
import DashboardCards from "../components/DashboardCards";
import AIInsightsCard from "../components/AIInsightsCard";
import ExpenseFilters from "../components/ExpenseFilters";
import ExpenseTable from "../components/ExpenseTable";

function Dashboard() {
  const [data, setData] = useState({
    totalExpenses: 0,
    totalAmount: 0,
    categoryWise: {},
  });

    const [expenses, setExpenses] = useState([]); 
    const navigate = useNavigate( );

    const [ search, setSearch] = useState("");
    const [categoryFilter, setCategoryFilter] = useState("");

    const [dateFilter, setDateFilter] = useState("");
    
    const [insights, setInsights] = useState([]);

  useEffect(() => {
    const fetchDashboard = async () => {

     const token = localStorage.getItem("token");

    if (!token) {
      navigate("/");
      return;
    }

      try {
        const token = localStorage.getItem("token");

        const response = await api.get("/dashboard", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        setData(response.data);

        const expenseResponse = await api.get("/expenses", {
  headers: {
    Authorization: `Bearer ${token}`,
  },
});

setExpenses(expenseResponse.data);

      } catch (err) {
        console.log(err);

        localStorage.removeItem("token"); 
      }
    };

const fetchAIInsights = async () => {
  try {
    const token = localStorage.getItem("token");

    const response = await api.get("/ai/insights", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    
    console.log(response.data);

    setInsights(response.data.insights);
  } catch (error) {
    console.log(error.response);
    console.log(error.response?.data);
  }
};

    fetchDashboard();
    fetchAIInsights();
  }, []);

  const handleDelete = async (id) => {
  try {
    const token = localStorage.getItem("token");

    await api.delete(`/expenses/${id}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    setExpenses(expenses.filter((expense) => expense._id !== id));

    alert("Expense Deleted Successfully!");
  } catch (err) {
    console.log(err);
  }
};

const handleEdit = (expense) => {
  navigate("/edit-expense", {
    state: expense,
  });
};

const handleExportPDF = () => {
  const doc = new jsPDF();

  doc.setFontSize(18);
  doc.text("Smart Expense Tracker", 14, 20);

  doc.setFontSize(12);
  doc.text("Expense Report", 14, 30);

  const savedData = JSON.parse(localStorage.getItem("user"));

  doc.text(`Name: ${savedData.user.name}`, 14, 40);
  doc.text(`Email: ${savedData.user.email}`, 14, 48);
  doc.text(`Date: ${new Date().toLocaleDateString()}`, 14, 56);

  const tableData = expenses.map((expense) => [
    expense.title,
    expense.category,
    `₹ ${expense.amount}`,
    new Date(expense.createdAt).toLocaleDateString(),
  ]);

  autoTable(doc, {
    startY: 65,
    head: [["Title", "Category", "Amount", "Date"]],
    body: tableData,
  });

  const total = expenses.reduce(
    (sum, expense) => sum + expense.amount,
    0
  );

  doc.text(
    `Total Expense: ₹ ${total}`,
    14,
    doc.lastAutoTable.finalY + 15
  );

  doc.save("Expense_Report.pdf");
};

const handleExportExcel = () => {
  const excelData = expenses.map((expense) => ({
    Title: expense.title,
    Category: expense.category,
    Amount: expense.amount,
    Date: new Date(expense.createdAt).toLocaleDateString(),
    Description: expense.description || "",
  }));

  const worksheet = XLSX.utils.json_to_sheet(excelData);

  const workbook = XLSX.utils.book_new();

  XLSX.utils.book_append_sheet(
    workbook,
    worksheet,
    "Expenses"
  );

  const excelBuffer = XLSX.write(workbook, {
    bookType: "xlsx",
    type: "array",
  });

  const fileData = new Blob([excelBuffer], {
    type:
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;charset=UTF-8",
  });

  saveAs(fileData, "Expense_Report.xlsx");
};

  return (
    <>
    <Sidebar/>

    <div className="dashboard-container" 
     
    >
       
      <DashboardHeader
      handleExportPDF={handleExportPDF}
      handleExportExcel={handleExportExcel}
      />

      <DashboardCards data ={data} />

         <div className="card shadow-lg border-0 rounded-4 mt-5 chart-card">
        <div className="card-body">
        <h4 className="fw-bold mb-4">📊 Expense by Category</h4>

         <ExpensePieChart categoryWise={data.categoryWise} />
         </div>
         </div>


        <div className="card shadow-lg border-0 rounded-4 mt-5 chart-card">
        <div className="card-body">
        <h4 className="fw-bold mb-4">📈 Monthly Expenses</h4>

         <ExpenseBarChart expenses={expenses} />
         </div>
         </div>

<AIInsightsCard insights={insights} />

<ExpenseFilters
  search={search}
  setSearch={setSearch}
  categoryFilter={categoryFilter}
  setCategoryFilter={setCategoryFilter}
  dateFilter={dateFilter}
  setDateFilter={setDateFilter}
/>

<ExpenseTable
  expenses={expenses}
  search={search}
  categoryFilter={categoryFilter}
  dateFilter={dateFilter}
  handleEdit={handleEdit}
  handleDelete={handleDelete}
/>

        </div>

      
</>
    
  );

}
export default Dashboard;