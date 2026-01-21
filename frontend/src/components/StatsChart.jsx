import { LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts";

export default function StatsChart({ data }) {
  const formatted = data.map((d) => ({
    year: d._id,
    total: d.total,
    solved: d.solved
  }));

  return (
    <div className="bg-white p-4 rounded-xl shadow">
      <h3 className="font-bold mb-3">Year-wise Complaints Report</h3>
      <LineChart width={500} height={250} data={formatted}>
        <CartesianGrid />
        <XAxis dataKey="year" />
        <YAxis />
        <Tooltip />
        <Line type="monotone" dataKey="total" />
        <Line type="monotone" dataKey="solved" />
      </LineChart>
    </div>
  );
}
