import { useEffect, useState, useContext } from "react";
import api from "../api/axios";
import ComplaintCard from "../components/ComplaintCard";
import { AuthContext } from "../context/AuthContext";
import { io } from "socket.io-client";

export default function CitizenDashboard() {
  const { user } = useContext(AuthContext);
  const [complaints, setComplaints] = useState([]);

  useEffect(() => {
    fetchComplaints();

    const socket = io("http://localhost:5000");
    socket.on("newComplaint", () => fetchComplaints());
    socket.on("complaintUpdated", () => fetchComplaints());

    return () => socket.disconnect();
  }, []);

  const fetchComplaints = async () => {
    if (!user) return;
    const res = await api.get("/complaints", {
      headers: { Authorization: `Bearer ${user.token}` }
    });
    setComplaints(res.data);
  };

  if (!user)
    return (
      <div className="text-center mt-10 text-gray-600">
        Please Login to view your complaints.
      </div>
    );

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Your Complaints</h2>

      <div className="grid md:grid-cols-3 gap-4">
        {complaints.map((c) => (
          <ComplaintCard key={c._id} c={c} />
        ))}
      </div>
    </div>
  );
}
