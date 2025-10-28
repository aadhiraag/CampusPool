// server/routes/notesRoutes.js
const express = require("express");
const multer = require("multer");
const path = require("path");
const Notes = require("../models/Notes");

const router = express.Router();

// Multer storage config
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  },
});

const upload = multer({ storage });

// Upload Notes API
router.post("/upload", upload.single("file"), async (req, res) => {
  try {
    const newNote = new Notes({
      fileName: req.file.filename,
      uploadedBy: req.body.userEmail,
    });
    await newNote.save();
    res.json({ message: "Note uploaded successfully!" });
  } catch (error) {
    res.status(500).json({ error: "Upload failed!" });
  }
});

// Fetch Notes API
router.get("/", async (req, res) => {
  try {
    const notes = await Notes.find().sort({ createdAt: -1 });
    res.json(notes);
  } catch {
    res.status(500).json({ error: "Unable to fetch notes" });
  }
});

module.exports = router;
