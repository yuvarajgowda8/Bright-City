import express from "express";
import { protect } from "../middleware/authMiddleware.js";
import { authorizeRoles } from "../middleware/roleMiddleware.js";
import { getYearWiseStats } from "../controllers/adminController.js";

const router = express.Router();

router.get("/stats", protect, authorizeRoles("admin"), getYearWiseStats);

export default router;
