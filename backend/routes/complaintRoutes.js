import express from "express";
import {
  createComplaint,
  getComplaints,
  updateComplaintStatus,
  citizenConfirmSolved
} from "../controllers/complaintController.js";
import { protect } from "../middleware/authMiddleware.js";
import { upload } from "../middleware/uploadMiddleware.js";

const router = express.Router();

router.post("/", protect, upload.single("image"), createComplaint);
router.get("/", protect, getComplaints);
router.put("/:id/status", protect, updateComplaintStatus);
router.put("/:id/verify", protect, citizenConfirmSolved);

export default router;
