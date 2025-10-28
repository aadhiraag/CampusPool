// server/models/User.js
const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: { type: String, default: "" },
  registerNumber: { type: String, default: "" },
  department: { type: String, default: "" }, // e.g. CSE, IT...
  specialization: { type: String, default: "" }, // e.g. CSE DS, CSE AI...
  year: { type: String, default: "" }, // e.g. "1", "2", "3", "4"
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  profilePic: { type: String, default: "" }, // optional
}, { timestamps: true });

// instance method / virtual-like helper (call from code)
userSchema.methods.isProfileComplete = function () {
  return Boolean(this.name && this.registerNumber && this.department && this.year);
};

module.exports = mongoose.model("User", userSchema);
