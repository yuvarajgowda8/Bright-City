import { useEffect, useState, useContext } from "react";
import api from "../api/axios";
import { AuthContext } from "../context/AuthContext";
import { io } from "socket.io-client";
import { Link } from "react-router-dom";

export default function OfficerDashboard() {
  const { user } = useContext(AuthContext);
  const [complaints, setComplaints] = useState([]);

  useEffect(() => {
    if (user?.role === "officer") fetchComplaints();

    const socket = io("http://localhost:5000");
    socket.on("complaintUpdated", () => user && fetchComplaints());
    socket.on("newComplaint", () => user && fetchComplaints());

    return () => socket.disconnect();
    // eslint-disable-next-line
  }, [user]);

  const fetchComplaints = async () => {
    const res = await api.get("/complaints", {
      headers: { Authorization: `Bearer ${user.token}` }
    });

    // ✅ Officer sees ALL problems BUT only pending & in_progress
    const active = res.data.filter(
      (c) => c.status === "pending" || c.status === "in_progress"
    );

    setComplaints(active);
  };

  const updateStatus = async (id, status) => {
    await api.put(
      `/complaints/${id}/status`,
      { status },
      {
        headers: { Authorization: `Bearer ${user.token}` }
      }
    );

    fetchComplaints();
  };

  if (!user || user.role !== "officer") {
    return (
      <div className="min-h-screen bg-[#070b16] flex items-center justify-center text-white">
        Unauthorized
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#070b16] p-6 text-white">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-extrabold mb-2">
          Officer Dashboard 🚔
        </h2>
        <p className="text-white/60 mb-6">
          Active Complaints (Pending / In Progress)
        </p>

        {complaints.length === 0 ? (
          <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
            ✅ No active complaints right now.
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-3">
            {complaints.map((c) => (
              <div
                key={c._id}
                className="rounded-2xl bg-white/5 border border-white/10 overflow-hidden"
              >
                <div className="h-52 bg-black/30">
                  {c.image ? (
                    <img
                      src={`http://localhost:5000${c.image}`}
                      alt="complaint"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="h-full flex items-center justify-center text-white/40">
                      No Image
                    </div>
                  )}
                </div>

                <div className="p-4">
                 
                    <Link
                      to={`/complaint/${c._id}`}
                      className="px-3 py-2 rounded-xl bg-white/10 border border-white/10 text-white font-semibold"
                    >
                      View
                    </Link>
                  </div>

                  <p className="mt-3 text-xs text-white/50">
                    Status: {c.status}
                  </p>
                </div>
             
            ))}
          </div>
        )}
      </div>
    </div>
  );
}