import Complaint from "../models/Complaint.js";

export const createComplaint = async (req, res) => {
  const { title, description, category, address, lat, lng } = req.body;

  const complaint = await Complaint.create({
    title,
    description,
    category,
    image: req.file ? `/uploads/${req.file.filename}` : null,
    location: { address, lat, lng },
    createdBy: req.user._id
  });

  req.io.emit("newComplaint", complaint);
  res.status(201).json(complaint);
};

export const getComplaints = async (req, res) => {
  let filter = {};
  if (req.user.role === "citizen") filter.createdBy = req.user._id;
  if (req.user.role === "officer") filter.category = req.user.department;

  const complaints = await Complaint.find(filter)
    .populate("createdBy", "name email")
    .populate("assignedTo", "name email")
    .sort({ createdAt: -1 });

  res.json(complaints);
};

export const updateComplaintStatus = async (req, res) => {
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
};

export const citizenConfirmSolved = async (req, res) => {
  const complaint = await Complaint.findById(req.params.id);

  if (!complaint) return res.status(404).json({ message: "Not found" });

  if (complaint.createdBy.toString() !== req.user._id.toString()) {
    return res.status(403).json({ message: "Only complaint owner can verify" });
  }

  complaint.citizenConfirmedSolved = true;
  complaint.status = "verified";

  await complaint.save();
  req.io.emit("complaintUpdated", complaint);
  res.json(complaint);
};
