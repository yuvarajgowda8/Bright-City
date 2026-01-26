import { useState, useContext } from "react";
import api from "../api/axios";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);

  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();

    if (!email || !password) {
      alert("❌ Please enter email and password");
      return;
    }

    try {
      setLoading(true);

      const res = await api.post("/auth/login", { email, password });

      login(res.data);
      alert("✅ Login Successful!");

     if (res.data.role === "admin") navigate("/admin");
     else if (res.data.role === "officer") navigate("/officer");
     else navigate("/");
    } catch (err) {
      console.log("LOGIN ERROR:", err.response?.data || err.message);
      alert(err.response?.data?.message || "❌ Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
     <div className="min-h-screen bg-[#070b16] flex items-center justify-upper px-4">
    <div className="max-w-md mx-auto mt-10 bg-white p-6 shadow rounded-xl">
      <h2 className="text-xl font-bold mb-4">Login</h2>

      <form onSubmit={submit} className="space-y-3">
        <input
          placeholder="Email"
          className="w-full border p-2 rounded"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full border p-2 rounded"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          disabled={loading}
          className="bg-blue-600 text-white w-full py-2 rounded"
        >
          {loading ? "Logging in..." : "Login"}
        </button>
      </form>
    </div>
    </div>
  );
}
