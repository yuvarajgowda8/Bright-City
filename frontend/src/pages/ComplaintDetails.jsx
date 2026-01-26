import { useContext, useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../api/axios";
import { AuthContext } from "../context/AuthContext";
import MapView from "../components/MapView";

export default function ComplaintDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);

  const [complaint, setComplaint] = useState(null);
  const [loading, setLoading] = useState(true);

  const [newStatus, setNewStatus] = useState("pending");

  useEffect(() => {
    fetchComplaint();
    // eslint-disable-next-line
  }, []);

  const fetchComplaint = async () => {
    try {
      const res = await api.get("/complaints", {
        headers: { Authorization: `Bearer ${user?.token}` }
      });

      // Find complaint by id
      const found = res.data.find((c) => c._id === id);

      if (!found) {
        alert("Complaint not found!");
        navigate("/");
        return;
      }

      setComplaint(found);
      setNewStatus(found.status);
      setLoading(false);
    } catch (err) {
      console.log(err);
      alert("Failed to load complaint details");
      setLoading(false);
    }
  };

  const updateStatus = async () => {
    try {
      await api.put(
        `/complaints/${id}/status`,
        { status: newStatus },
        {
          headers: { Authorization: `Bearer ${user.token}` }
        }
      );
      alert("✅ Status updated successfully");
      fetchComplaint();
    } catch (err) {
      console.log(err);
      alert("❌ Failed to update status");
    }
  };

  const verifySolved = async () => {
    try {
      await api.put(
        `/complaints/${id}/verify`,
        {},
        {
          headers: { Authorization: `Bearer ${user.token}` }
        }
      );

      alert("✅ Complaint marked as VERIFIED (Solved)");
      fetchComplaint();
    } catch (err) {
      console.log(err);
      alert("❌ Failed to verify complaint");
    }
  };

  if (!user) {
    return (
      <div className="text-center mt-10 text-gray-600">
        Please login to view complaint details.
      </div>
    );
  }

  if (loading) return <div className="text-center mt-10">Loading...</div>;

  if (!complaint)
    return <div className="text-center mt-10">Complaint not found.</div>;

  const isOwner =
    complaint.createdBy?._id?.toString() === user._id?.toString();

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="bg-white rounded-xl shadow p-6">
        <h2 className="text-2xl font-bold text-blue-600 mb-2">
          {complaint.title}
        </h2>

        <p className="text-gray-700 mb-3">{complaint.description}</p>

        <div className="flex flex-wrap gap-3 mb-4">
          <span className="text-xs bg-blue-100 text-blue-600 px-3 py-1 rounded-full">
            Category: {complaint.category}
          </span>

          <span className="text-xs bg-green-100 text-green-700 px-3 py-1 rounded-full">
            Status: {complaint.status}
          </span>

          <span className="text-xs bg-gray-100 text-gray-700 px-3 py-1 rounded-full">
            Citizen Verified: {complaint.citizenConfirmedSolved ? "Yes ✅" : "No ❌"}
          </span>
        </div>

        {/* ✅ Complaint Image */}
        {complaint.image && (
          <div className="mb-4">
            <h3 className="font-semibold mb-2">Uploaded Photo</h3>
            <img
              src={`http://localhost:5000${complaint.image}`}
              alt="complaint"
              className="w-full max-h-[400px] object-cover rounded-xl border"
            />
          </div>
        )}

        {/* ✅ Map */}
        <div className="mb-4">
          <h3 className="font-semibold mb-2">Complaint Location</h3>
          <MapView
            lat={complaint.location?.lat}
            lng={complaint.location?.lng}
            address={complaint.location?.address}
          />
        </div>

        {/* ✅ Status Update (Officer/Admin) */}
        {(user.role === "officer" || user.role === "admin") && (
          <div className="bg-gray-50 p-4 rounded-xl border mb-4">
            <h3 className="font-bold mb-2">Officer Controls</h3>

            <div className="flex gap-2 flex-wrap items-center">
              <select
                className="border p-2 rounded"
                value={newStatus}
                onChange={(e) => setNewStatus(e.target.value)}
              >
                <option value="pending">Pending</option>
                <option value="in_progress">In Progress</option>
                <option value="resolved">Resolved</option>
                <option value="verified">Verified</option>
              </select>

              <button
                onClick={updateStatus}
                className="bg-blue-600 text-white px-4 py-2 rounded"
              >
                Update Status
              </button>
            </div>
          </div>
        )}

        {/* ✅ Citizen Verify Solved */}
        {user.role === "user" && isOwner && complaint.status !== "resolved" && (
  <button
    onClick={async () => {
      await api.put(
        `/complaints/${id}/user-resolve`,
        {},
        { headers: { Authorization: `Bearer ${user.token}` } }
      );
      alert("✅ Marked as Resolved!");
      fetchComplaint();
    }}
    className="bg-green-600 text-white px-4 py-2 rounded"
  >
    ✅ Mark as Resolved
  </button>
)}

        {/* ✅ Back Button */}
        <div className="mt-6">
          <button
            className="bg-gray-200 px-4 py-2 rounded"
            onClick={() => navigate(-1)}
          >
            ⬅ Back
          </button>
        </div>
      </div>
    </div>
  );
}
