const express = require("express");
const router = express.Router();
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const User = require("../models/User");

const JWT_SECRET = "CampusPoolSecretKey";

// ✅ Signup
router.post("/signup", async (req, res) => {
  try {
    const { name, email, password, department, year } = req.body;

    const existingUser = await User.findOne({ email });
    if (existingUser) return res.status(400).json({ message: "User already exists!" });

    const hashedPass = await bcrypt.hash(password, 10);

    const newUser = new User({ name, email, password: hashedPass, department, year });
    await newUser.save();

    const token = jwt.sign({ email }, JWT_SECRET, { expiresIn: "7d" });

    res.json({ message: "Signup successful!", token, email });
  } catch (error) {
    res.status(500).json({ message: "Signup failed!" });
  }
});

// ✅ Login
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ message: "User not found" });

    const match = await bcrypt.compare(password, user.password);
    if (!match) return res.status(400).json({ message: "Incorrect password" });

    const token = jwt.sign({ email }, JWT_SECRET, { expiresIn: "7d" });

    res.json({ message: "Login successful!", token, email });
  } catch (error) {
    res.status(500).json({ message: "Login failed!" });
  }
});

module.exports = router;
