import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend,
} from "chart.js";

import { Bar } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend
);

function ExpenseBarChart({ expenses }) {
  const monthlyData = {};

  expenses.forEach((expense) => {
    const month = new Date(expense.createdAt).toLocaleString("default", {
      month: "short",
    });

    monthlyData[month] =
      (monthlyData[month] || 0) + expense.amount;
  });

  const data = {
    labels: Object.keys(monthlyData),
    datasets: [
      {
        label: "Monthly Expenses",
        data: Object.values(monthlyData),
        backgroundColor: "#36A2EB",
      },
    ],
  };

  return <Bar data={data} />;
}

export default ExpenseBarChart;