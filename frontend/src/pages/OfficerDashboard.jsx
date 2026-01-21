import { useEffect, useState, useContext } from "react";
import api from "../api/axios";
import ComplaintCard from "../components/ComplaintCard";
import { AuthContext } from "../context/AuthContext";

export default function OfficerDashboard() {
  const { user } = useContext(AuthContext);
  const [complaints, setComplaints] = useState([]);

  useEffect(() => {
    fetchComplaints();
  }, []);

  const fetchComplaints = async () => {
    const res = await api.get("/complaints", {
      headers: { Authorization: `Bearer ${user.token}` }
    });
    setComplaints(res.data);
  };

  if (!user || user.role !== "officer")
    return <div className="text-center mt-10">Unauthorized</div>;

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">
        Department Complaints ({user.department})
      </h2>

      <div className="grid md:grid-cols-3 gap-4">
        {complaints.map((c) => (
          <ComplaintCard key={c._id} c={c} />
        ))}
      </div>
    </div>
  );
}
