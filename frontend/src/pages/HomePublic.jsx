import { useEffect, useState } from "react";
import api from "../api/axios";
import Hero from "../components/Hero";

export default function HomePublic() {
  const [solved, setSolved] = useState([]);

  useEffect(() => {
    fetchSolved();
  }, []);

  const fetchSolved = async () => {
    const res = await api.get("/complaints/public/solved");
    setSolved(res.data);
  };

  return (
    <div className="min-h-screen bg-[#070b16]">
      <Hero />

      {/* ✅ Scroll destination */}
     <div id="resolved" className="max-w-6xl mx-auto px-6 py-12 scroll-mt-28">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-white text-2xl font-bold">✅ Solved Problems</h2>
          <span className="text-white/60 text-sm">Total: {solved.length}</span>
        </div>

        {solved.length === 0 ? (
          <div className="bg-white/5 border border-white/10 rounded-2xl p-6 text-white/80">
            No solved complaints yet.
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-3">
            {solved.map((c) => (
              <div
                key={c._id}
                className="rounded-2xl bg-white/5 border border-white/10 overflow-hidden hover:bg-white/10 transition"
              >
                <div className="w-full h-56 bg-black/30">
                  {c.image ? (
                    <img
                      src={`http://localhost:5000${c.image}`}
                      alt="complaint"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-white/40">
                      No Image
                    </div>
                  )}
                </div>

                <div className="p-4 text-white">
                  <h3 className="font-bold text-lg">{c.title}</h3>
                  <p className="text-white/70 text-sm mt-1">{c.description}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}