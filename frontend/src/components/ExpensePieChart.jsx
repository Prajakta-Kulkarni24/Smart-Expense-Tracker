import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
} from "chart.js";

import { Pie } from "react-chartjs-2";

ChartJS.register(
  ArcElement,
  Tooltip,
  Legend
);

function ExpensePieChart({ categoryWise }) {
  const data = {
    labels: Object.keys(categoryWise),

    datasets: [
      {
        label: "Expenses",
        data: Object.values(categoryWise),
        backgroundColor: [
          "#4CAF50",
          "#2196F3",
          "#FF9800",
          "#E91E63",
          "#9C27B0",
          "#F44336",
          "#00BCD4",
        ],
        borderWidth: 1,
      },
    ],
  };

  return (
    <div
      style={{
        width: "400px",
        margin: "30px auto",
      }}
    >
      <Pie data={data} />
    </div>
  );
}

export default ExpensePieChart;