import { useState, useContext } from "react";
import api from "../api/axios";
import { AuthContext } from "../context/AuthContext";
import { useNavigate, Link } from "react-router-dom";

export default function Register() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "citizen",
    department: "general"
  });

  const [loading, setLoading] = useState(false);
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();

    if (!form.name || !form.email || !form.password) {
      alert("❌ Please fill all fields");
      return;
    }

    try {
      setLoading(true);
      const res = await api.post("/auth/register", form);
      login(res.data);
      navigate("/");
    } catch (err) {
      console.log("REGISTER ERROR:", err.response?.data || err.message);
      alert(err.response?.data?.message || "❌ Register failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#070b16] flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-white/5 border border-white/10 rounded-2xl p-6 text-white shadow-xl">
        <h2 className="text-2xl font-extrabold">Create Account</h2>
        <p className="text-white/70 mt-1 text-sm">
          Join Bright City and report city issues
        </p>

        <form onSubmit={submit} className="space-y-4 mt-6">
          <input
            className="w-full bg-white/10 border border-white/10 rounded-xl p-3 outline-none"
            placeholder="Name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />

          <input
            className="w-full bg-white/10 border border-white/10 rounded-xl p-3 outline-none"
            placeholder="Email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />

          <input
            className="w-full bg-white/10 border border-white/10 rounded-xl p-3 outline-none"
            placeholder="Password"
            type="password"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
          />

          <select
            className="w-full bg-black/15 border border-black/05 rounded-xl p-3 outline-none"
            value={form.role}
            onChange={(e) => setForm({ ...form, role: e.target.value })}
          >
            <option value="citizen">Citizen</option>
            <option value="officer">Govt Officer</option>
            <option value="user">User</option>
          </select>

          <select
            className="w-full bg-black/10 text-red border border-black/05 rounded-xl p-3 outline-none"
            value={form.department}
            onChange={(e) => setForm({ ...form, department: e.target.value })}
          >
            <option value="general">General</option>
            <option value="streetlight">Street Light</option>
            <option value="waste">Waste</option>
            <option value="pothole">Pothole</option>
            <option value="water">Water</option>
          </select>

          <button
            disabled={loading}
            className="w-full bg-white text-black font-bold py-3 rounded-xl hover:scale-[1.02] transition"
          >
            {loading ? "Registering..." : "Register"}
          </button>
        </form>

        <p className="text-white/60 text-sm mt-5">
          Already have an account?{" "}
          <Link className="text-white font-semibold underline" to="/login">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}