require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

// Middlewares ✅ AFTER declaring app
app.use(cors());
app.use(express.json());

// Routes
const notesRoutes = require("./routes/notes");
const authRoutes = require("./routes/auth");
// after other route imports and app.use(express.json())
const profileRoutes = require("./routes/profile");
app.use("/api/profile", profileRoutes);

app.use("/api/notes", notesRoutes);
app.use("/api/auth", authRoutes);

const PORT = process.env.PORT || 5000;

// Database connection
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected!"))
  .catch((err) => console.error("MongoDB connection error:", err));

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
const path = require('path');

// serve uploaded files
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// notes routes
app.use("/api/notes", notesRoutes);
app.use("/uploads", express.static("uploads"));
