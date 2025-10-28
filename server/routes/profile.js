// server/routes/profile.js
const express = require("express");
const router = express.Router();
const User = require("../models/User");

// Get profile by email (or by id if you prefer)
router.get("/", async (req, res) => {
  try {
    const { email } = req.query;
    if (!email) return res.status(400).json({ error: "email query required" });

    const user = await User.findOne({ email }).select("-password");
    if (!user) return res.status(404).json({ error: "User not found" });

    res.json(user);
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
});

// Update profile
router.put("/", async (req, res) => {
  try {
    const { email, name, registerNumber, department, specialization, year, profilePic } = req.body;
    if (!email) return res.status(400).json({ error: "email required" });

    const user = await User.findOne({ email });
    if (!user) return res.status(404).json({ error: "User not found" });

    user.name = name ?? user.name;
    user.registerNumber = registerNumber ?? user.registerNumber;
    user.department = department ?? user.department;
    user.specialization = specialization ?? user.specialization;
    user.year = year ?? user.year;
    user.profilePic = profilePic ?? user.profilePic;

    await user.save();

    const userSafe = user.toObject();
    delete userSafe.password;

    res.json({ message: "Profile updated", user: userSafe });
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
});

module.exports = router;
