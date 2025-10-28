const mongoose = require("mongoose");

const NotesSchema = new mongoose.Schema({
  fileName: String,
  uploadedBy: String,
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model("Notes", NotesSchema);
