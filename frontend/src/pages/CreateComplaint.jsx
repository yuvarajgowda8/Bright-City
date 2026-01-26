import { useState, useContext } from "react";
import api from "../api/axios";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import MapView from "../components/MapView";

export default function CreateComplaint() {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  const [form, setForm] = useState({
    title: "",
    description: "",
    category: "streetlight",
    address: "",
    lat: "",
    lng: ""
  });

  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(false);

  // ✅ Get current location from GPS
  const getCurrentLocation = () => {
    if (!navigator.geolocation) {
      alert("Geolocation not supported");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setForm({
          ...form,
          lat: pos.coords.latitude,
          lng: pos.coords.longitude
        });
      },
      () => {
        alert("Location access denied!");
      }
    );
  };

  const submit = async (e) => {
    e.preventDefault();

    if (!form.title || !form.description || !form.address) {
      alert("❌ Please fill Title, Description, and Location");
      return;
    }

    try {
      setLoading(true);

      const fd = new FormData();
      Object.keys(form).forEach((key) => fd.append(key, form[key]));
      if (image) fd.append("image", image);

      await api.post("/complaints", fd, {
        headers: {
          Authorization: `Bearer ${user.token}`,
          "Content-Type": "multipart/form-data"
        }
      });

      alert("✅ Complaint submitted successfully!");
      navigate("/");
    } catch (err) {
      console.log(err);
      alert("❌ Complaint submission failed");
    } finally {
      setLoading(false);
    }
  };

  if (!user) return <div className="text-center mt-10">Login Required</div>;

  return (
    <div className="min-h-screen bg-[#070b16] p-6">
      <div className="max-w-2xl mx-auto bg-white/5 border border-white/10 rounded-2xl p-6 text-white shadow-xl">
        <h2 className="text-2xl font-bold mb-4">Raise a Complaint 🚨</h2>

        <form onSubmit={submit} className="space-y-4">
          <input
            placeholder="Problem Title"
            className="w-full bg-white/10 border border-white/10 rounded-xl p-3 outline-none"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
          />

          <textarea
            placeholder="Problem Description"
            className="w-full bg-white/10 border border-white/10 rounded-xl p-3 outline-none"
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
          />

          <select
            className="w-full bg-white/10 border border-white/10 rounded-xl p-3 outline-none"
            value={form.category}
            onChange={(e) => setForm({ ...form, category: e.target.value })}
          >
            <option value="streetlight">Street Light</option>
            <option value="waste">Waste</option>
            <option value="pothole">Pothole</option>
            <option value="water">Water</option>
            <option value="other">Other</option>
          </select>

          {/* ✅ Exact Location */}
          <input
            placeholder="Exact Location (Eg: Near MG Road, Bengaluru)"
            className="w-full bg-white/10 border border-white/10 rounded-xl p-3 outline-none"
            value={form.address}
            onChange={(e) => setForm({ ...form, address: e.target.value })}
          />

          {/* ✅ GPS Buttons */}
          <div className="flex gap-3 flex-wrap">
            <button
              type="button"
              onClick={getCurrentLocation}
              className="px-4 py-2 rounded-xl bg-white text-black font-semibold hover:scale-[1.02] transition"
            >
              📍 Use Current Location
            </button>

            <button
              type="button"
              onClick={() => setForm({ ...form, lat: "", lng: "" })}
              className="px-4 py-2 rounded-xl bg-white/10 border border-white/10 text-white font-semibold hover:bg-white/20 transition"
            >
              Reset Location
            </button>
          </div>

          {/* ✅ Manual Lat/Lng */}
          <div className="grid md:grid-cols-2 gap-3">
            <input
              placeholder="Latitude"
              className="w-full bg-white/10 border border-white/10 rounded-xl p-3 outline-none"
              value={form.lat}
              onChange={(e) => setForm({ ...form, lat: e.target.value })}
            />

            <input
              placeholder="Longitude"
              className="w-full bg-white/10 border border-white/10 rounded-xl p-3 outline-none"
              value={form.lng}
              onChange={(e) => setForm({ ...form, lng: e.target.value })}
            />
          </div>

          {/* ✅ Map Preview */}
          {form.lat && form.lng && (
            <div>
              <p className="text-white/70 text-sm mb-2">
                Map Preview (Your Complaint Location)
              </p>
              <MapView lat={form.lat} lng={form.lng} address={form.address} />
            </div>
          )}

          {/* ✅ Upload Image */}
          <input
            type="file"
            className="w-full bg-white/10 border border-white/10 rounded-xl p-3 outline-none"
            onChange={(e) => setImage(e.target.files[0])}
          />

          <button
            disabled={loading}
            className="w-full bg-white text-black font-bold py-3 rounded-xl hover:scale-[1.02] transition"
          >
            {loading ? "Submitting..." : "Submit Complaint"}
          </button>
        </form>
      </div>
    </div>
  );
}