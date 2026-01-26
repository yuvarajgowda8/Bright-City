import { useEffect, useState, useContext } from "react";
import api from "../api/axios";
import { AuthContext } from "../context/AuthContext";

export default function AdminDashboard() {
  const { user } = useContext(AuthContext);
  const [complaints, setComplaints] = useState([]);

  useEffect(() => {
    if (user?.role === "admin") fetchComplaints();
    // eslint-disable-next-line
  }, [user]);

  const fetchComplaints = async () => {
    const res = await api.get("/complaints", {
      headers: { Authorization: `Bearer ${user.token}` }
    });
    setComplaints(res.data);
  };

  const updateStatus = async (id, status) => {
    await api.put(
      `/complaints/${id}/status`,
      { status },
      { headers: { Authorization: `Bearer ${user.token}` } }
    );
    fetchComplaints();
  };

  if (!user || user.role !== "admin") {
    return (
      <div className="min-h-screen bg-[#070b16] flex items-center justify-center text-white">
        Unauthorized
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#070b16] p-6 text-white">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-extrabold mb-2">Admin Dashboard 🛡️</h2>
        <p className="text-white/60 mb-6">
          Manage all city complaints and update their status
        </p>

        {complaints.length === 0 ? (
          <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
            No complaints found.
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
                  <h3 className="font-bold text-lg">{c.title}</h3>
                  <p className="text-white/70 text-sm mt-1">{c.description}</p>

                  <p className="mt-2 text-xs text-white/50">
                    Current Status: <b>{c.status}</b>
                  </p>

                  <div className="mt-4 flex gap-2 flex-wrap">
                    <button
                      onClick={() => updateStatus(c._id, "in_progress")}
                      className="px-3 py-2 rounded-xl bg-white text-black font-semibold"
                    >
                      Under Working
                    </button>

                    <button
                      onClick={() => updateStatus(c._id, "resolved")}
                      className="px-3 py-2 rounded-xl bg-green-500 text-white font-semibold"
                    >
                      Resolved
                    </button>

                    <button
                      onClick={() => updateStatus(c._id, "not_solved")}
                      className="px-3 py-2 rounded-xl bg-red-500 text-white font-semibold"
                    >
                      Not Solved
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}