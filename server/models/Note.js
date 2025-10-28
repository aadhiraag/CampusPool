// server/models/Note.js
const mongoose = require('mongoose');

const noteSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, default: '' },
  department: { type: String, default: '' },       // e.g. CSE, ECE
  specialization: { type: String, default: '' },    // e.g. CSE DS
  semester: { type: String, default: '' },          // e.g. 5
  uploaderEmail: { type: String, required: true },  // stores uploader email
  uploaderName: { type: String, default: '' },      // optional convenience
  fileUrl: { type: String },                        // e.g. /uploads/abcd.pdf
  fileType: { type: String },                       // mime type
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Note', noteSchema);
