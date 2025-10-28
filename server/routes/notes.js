// server/routes/notes.js
const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const Note = require('../models/Note');

// ensure uploads folder exists (server start script can create as well)
const UPLOADS_DIR = path.join(__dirname, '..', 'uploads');

// Multer storage config
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, UPLOADS_DIR),
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname);
    const safe = file.originalname
      .replace(/\s+/g, '-')
      .replace(/[^a-zA-Z0-9\-_\.]/g, '');
    cb(null, `${Date.now()}-${safe}`);
  }
});
const upload = multer({ storage });

// POST upload a note (file)
router.post('/', upload.single('file'), async (req, res) => {
  try {
    const { title, description, department, specialization, semester, uploaderEmail, uploaderName } = req.body;

    if (!req.file) return res.status(400).json({ error: 'No file uploaded' });

    const fileUrl = `/uploads/${req.file.filename}`;

    const newNote = new Note({
      title,
      description,
      department,
      specialization,
      semester,
      uploaderEmail,
      uploaderName,
      fileUrl,
      fileType: req.file.mimetype
    });

    const saved = await newNote.save();
    res.json({ message: 'Note uploaded', note: saved });
  } catch (err) {
    console.error('Upload error', err);
    res.status(500).json({ error: 'Upload failed' });
  }
});

// GET list all notes (with optional query filters)
router.get('/', async (req, res) => {
  try {
    const { department, specialization, semester } = req.query;
    const filter = {};
    if (department) filter.department = department;
    if (specialization) filter.specialization = specialization;
    if (semester) filter.semester = semester;

    const notes = await Note.find(filter).sort({ createdAt: -1 }).lean();
    res.json(notes);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch notes' });
  }
});

module.exports = router;
