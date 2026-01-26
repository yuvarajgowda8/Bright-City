import Complaint from "../models/Complaint.js";

// ✅ Create Complaint (User raises issue)
export const createComplaint = async (req, res) => {
  try {
    const { title, description, category, address, lat, lng } = req.body;

    const complaint = await Complaint.create({
      title,
      description,
      category,
      image: req.file ? `/uploads/${req.file.filename}` : null,
      location: {
        address,
        lat: lat ? Number(lat) : null,
        lng: lng ? Number(lng) : null
      },
      createdBy: req.user._id
    });

    req.io.emit("newComplaint", complaint);
    res.status(201).json(complaint);
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// ✅ Get Complaints (Role based)
export const getComplaints = async (req, res) => {
  try {
    let filter = {};

    // ✅ USER: sees only his complaints
    if (req.user.role === "user") {
      filter.createdBy = req.user._id;
    }

    // ✅ OFFICER: sees ALL problems (you asked this)
    // We will not filter by department now.
    if (req.user.role === "officer") {
      filter = {}; // all complaints
    }

    // ✅ ADMIN: sees all complaints
    if (req.user.role === "admin") {
      filter = {};
    }

    const complaints = await Complaint.find(filter)
      .populate("createdBy", "name email role")
      .populate("assignedTo", "name email role")
      .sort({ createdAt: -1 });

    res.json(complaints);
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// ✅ Officer/Admin update complaint status
export const updateComplaintStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const complaint = await Complaint.findById(req.params.id);

    if (!complaint) return res.status(404).json({ message: "Not found" });

    if (req.user.role === "officer" || req.user.role === "admin") {
      complaint.status = status;
      complaint.assignedTo = req.user._id;
      await complaint.save();

      req.io.emit("complaintUpdated", complaint);
      return res.json(complaint);
    }

    res.status(403).json({ message: "Only officer/admin can update status" });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// ✅ User marks his issue as Resolved (Solved)
export const userMarkResolved = async (req, res) => {
  try {
    const complaint = await Complaint.findById(req.params.id);

    if (!complaint) return res.status(404).json({ message: "Not found" });

    // Only owner can mark resolved
    if (complaint.createdBy.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Not allowed" });
    }

    complaint.status = "resolved";
    await complaint.save();

    req.io.emit("complaintUpdated", complaint);
    res.json(complaint);
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// ✅ User verifies solved (final confirmation)
export const userVerifySolved = async (req, res) => {
  try {
    const complaint = await Complaint.findById(req.params.id);

    if (!complaint) return res.status(404).json({ message: "Not found" });

    // Only owner can verify
    if (complaint.createdBy.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Only complaint owner can verify" });
    }

    complaint.citizenConfirmedSolved = true;
    complaint.status = "verified";

    await complaint.save();
    req.io.emit("complaintUpdated", complaint);
    res.json(complaint);
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};