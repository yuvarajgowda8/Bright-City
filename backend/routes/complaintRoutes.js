import express from "express";
import Complaint from "../models/Complaint.js";
import {
  createComplaint,
  getComplaints,
  updateComplaintStatus,
  userMarkResolved,
  userVerifySolved
} from "../controllers/complaintController.js";
import { protect } from "../middleware/authMiddleware.js";
import { upload } from "../middleware/uploadMiddleware.js";

const router = express.Router();

// ✅ PUBLIC Resolved Complaints (No login needed)
// ✅ Shows ONLY "resolved" (not verified)
router.get("/public/solved", async (req, res) => {
  try {
    const solved = await Complaint.find({ status: "resolved" })
      .populate("createdBy", "name")
      .sort({ createdAt: -1 });

    res.json(solved);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

// ✅ Create complaint (User)
router.post("/", protect, upload.single("image"), createComplaint);

// ✅ Get complaints based on role
router.get("/", protect, getComplaints);

// ✅ Officer/Admin update status
router.put("/:id/status", protect, updateComplaintStatus);

// ✅ User can mark complaint as resolved (Solved)
router.put("/:id/user-resolve", protect, userMarkResolved);

// ✅ User verifies solved (Final confirm)
router.put("/:id/verify", protect, userVerifySolved);

export default router;