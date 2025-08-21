const mongoose = require("mongoose");

const scanSchema = new mongoose.Schema({
  studentId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Student",
    required: true,
  },
  scannedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  sectionName: { type: String, required: true }, // e.g., 'certificate'
  scannedAt: { type: Date, default: Date.now },
});

scanSchema.index({ studentId: 1, sectionName: 1 }, { unique: true });

module.exports = mongoose.model("VolunteerScan", scanSchema);
