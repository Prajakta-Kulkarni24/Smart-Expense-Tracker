import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

function IncomeExpenseChart({ income, expense }) {
  const data = [
    {
      name: "Finance",
      Income: income,
      Expense: expense,
    },
  ];

  return (
    <ResponsiveContainer width="100%" height={350}>
      <BarChart data={data}>
        <CartesianGrid strokeDasharray="3 3" />

        <XAxis dataKey="name" />

        <YAxis />

        <Tooltip />

        <Bar dataKey="Income" fill="#198754" />

        <Bar dataKey="Expense" fill="#dc3545" />
      </BarChart>
    </ResponsiveContainer>
  );
}

export default IncomeExpenseChart;