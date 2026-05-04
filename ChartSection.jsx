import { PieChart, Pie, Cell } from "recharts";

function Chart({ data }) {
  const chartData = [
    { name: "Food", value: Number(data.food || 0) },
    { name: "Travel", value: Number(data.travel || 0) },
    { name: "Bills", value: Number(data.bills || 0) },
    { name: "Other", value: Number(data.other || 0) },
  ];

  const COLORS = ["#6366f1", "#22c55e", "#f59e0b", "#ec4899"];

  return (
    <div className="chart">
      <PieChart width={300} height={250}>
        <Pie data={chartData} dataKey="value" outerRadius={90}>
          {chartData.map((_, i) => (
            <Cell key={i} fill={COLORS[i]} />
          ))}
        </Pie>
      </PieChart>
    </div>
  );
}

export default Chart;