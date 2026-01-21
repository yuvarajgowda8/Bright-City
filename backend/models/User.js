import mongoose from "mongoose";
import bcrypt from "bcryptjs";

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },

    email: { type: String, required: true, unique: true },

    password: { type: String, required: true },

    role: {
      type: String,
      enum: ["citizen", "officer", "admin"],
      default: "citizen"
    },

    department: {
      type: String,
      enum: ["streetlight", "waste", "pothole", "water", "general"],
      default: "general"
    }
  },
  { timestamps: true }
);

// ✅ FIXED pre-save hook (no next issues)
userSchema.pre("save", async function () {
  if (!this.isModified("password")) return;
  this.password = await bcrypt.hash(this.password, 10);
});

// ✅ Password compare method
userSchema.methods.matchPassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

const User = mongoose.model("User", userSchema);
export default User;
