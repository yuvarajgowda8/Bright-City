import { useState, useContext } from "react";
import api from "../api/axios";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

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

  const submit = async (e) => {
    e.preventDefault();

    const fd = new FormData();
    Object.keys(form).forEach((key) => fd.append(key, form[key]));
    if (image) fd.append("image", image);

    await api.post("/complaints", fd, {
      headers: {
        Authorization: `Bearer ${user.token}`,
        "Content-Type": "multipart/form-data"
      }
    });

    navigate("/");
  };

  if (!user) return <div className="text-center mt-10">Login Required</div>;

  return (
    <div className="max-w-xl mx-auto mt-8 bg-white p-6 rounded-xl shadow">
      <h2 className="text-xl font-bold mb-4">Raise a Complaint</h2>

      <form onSubmit={submit} className="space-y-3">
        <input
          placeholder="Title"
          className="w-full border p-2 rounded"
          onChange={(e) => setForm({ ...form, title: e.target.value })}
        />
        <textarea
          placeholder="Description"
          className="w-full border p-2 rounded"
          onChange={(e) => setForm({ ...form, description: e.target.value })}
        />

        <select
          className="w-full border p-2 rounded"
          value={form.category}
          onChange={(e) => setForm({ ...form, category: e.target.value })}
        >
          <option value="streetlight">Street Light</option>
          <option value="waste">Waste</option>
          <option value="pothole">Pothole</option>
          <option value="water">Water</option>
          <option value="other">Other</option>
        </select>

        <input
          placeholder="Address"
          className="w-full border p-2 rounded"
          onChange={(e) => setForm({ ...form, address: e.target.value })}
        />

        <div className="grid grid-cols-2 gap-2">
          <input
            placeholder="Latitude"
            className="border p-2 rounded"
            onChange={(e) => setForm({ ...form, lat: e.target.value })}
          />
          <input
            placeholder="Longitude"
            className="border p-2 rounded"
            onChange={(e) => setForm({ ...form, lng: e.target.value })}
          />
        </div>

        <input
          type="file"
          className="w-full border p-2 rounded"
          onChange={(e) => setImage(e.target.files[0])}
        />

        <button className="bg-blue-600 text-white w-full py-2 rounded">
          Submit Complaint
        </button>
      </form>
    </div>
  );
}
