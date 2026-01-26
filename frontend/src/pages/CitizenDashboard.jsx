import { useEffect, useState, useContext } from "react";
import api from "../api/axios";
import { AuthContext } from "../context/AuthContext";
import Hero from "../components/Hero";

export default function CitizenDashboard() {
  const { user } = useContext(AuthContext);

  const [solved, setSolved] = useState([]);

  useEffect(() => {
    fetchSolvedProblems();
  }, []);

  const fetchSolvedProblems = async () => {
    try {
      const res = await api.get("/complaints/public/solved");
      setSolved(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="min-h-screen bg-[#070b16]">
      <Hero />

      <div className="max-w-6xl mx-auto px-6 py-12">
        {/* ✅ Welcome Box */}
        {!user ? (
          <div className="bg-white/5 border border-white/10 rounded-2xl p-6 text-white">
            <h2 className="text-xl font-bold">Welcome 👋</h2>
            <p className="text-white/70 mt-2">
              Please login to view complaints and raise new issues.
            </p>
          </div>
        ) : (
          <div className="bg-white/5 border border-white/10 rounded-2xl p-6 text-white">
            <h2 className="text-xl font-bold">Welcome {user.name} 👋</h2>
            <p className="text-white/70 mt-2">
              You can raise new issues and track complaint status.
            </p>
          </div>
        )}

        {/* ✅ SOLVED PROBLEMS SECTION BELOW WELCOME */}
        <div className="mt-10">
          <div className="flex justify-between items-center mb-5">
            <h2 className="text-white text-2xl font-bold">
              ✅ Resolved Problems
            </h2>
            <span className="text-white/60 text-sm">
              Total: {solved.length}
            </span>
          </div>

          {solved.length === 0 ? (
            <div className="bg-white/5 border border-white/10 rounded-2xl p-6 text-white/80">
              No resolved complaints yet.
            </div>
          ) : (
            <div className="grid gap-6 md:grid-cols-3">
              {solved.map((c) => (
                <div
                  key={c._id}
                  className="rounded-2xl bg-white/5 border border-white/10 overflow-hidden hover:bg-white/10 transition"
                >
                  {/* ✅ Big image */}
                  <div className="h-56 bg-black/30">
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

                  {/* ✅ Info */}
                  <div className="p-4 text-white">
                    <h3 className="font-bold text-lg">{c.title}</h3>
                    <p className="text-white/70 text-sm mt-1">
                      {c.description}
                    </p>
                    <div className="mt-3 flex justify-between items-center">
                      <span className="text-xs px-3 py-1 rounded-full bg-green-500/20 border border-green-400/20 text-green-200">
                        {c.status}
                      </span>
                      <span className="text-xs text-white/60">{c.category}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}