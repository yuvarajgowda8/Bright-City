import { useEffect, useState, useContext } from "react";
import api from "../api/axios";
import { AuthContext } from "../context/AuthContext";
import StatsChart from "../components/StatsChart";

export default function AdminDashboard() {
  const { user } = useContext(AuthContext);
  const [stats, setStats] = useState([]);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    const res = await api.get("/admin/stats", {
      headers: { Authorization: `Bearer ${user.token}` }
    });
    setStats(res.data);
  };

  if (!user || user.role !== "admin")
    return <div className="text-center mt-10">Unauthorized</div>;

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Admin Analytics Dashboard</h2>
      <StatsChart data={stats} />
    </div>
  );
}
