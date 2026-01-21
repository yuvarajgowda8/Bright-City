import mongoose from "mongoose";

const complaintSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: { type: String, required: true },

    category: {
      type: String,
      enum: ["streetlight", "waste", "pothole", "water", "other"],
      required: true
    },

    status: {
      type: String,
      enum: ["pending", "in_progress", "resolved", "verified"],
      default: "pending"
    },

    image: { type: String },

    location: {
      address: { type: String },
      lat: { type: Number },
      lng: { type: Number }
    },

    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    assignedTo: { type: mongoose.Schema.Types.ObjectId, ref: "User" },

    citizenConfirmedSolved: { type: Boolean, default: false }
  },
  { timestamps: true }
);

export default mongoose.model("Complaint", complaintSchema);
