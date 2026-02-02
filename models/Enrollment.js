const mongoose = require("mongoose");

const enrollmentSchema = new mongoose.Schema({
  userId: mongoose.Schema.Types.ObjectId,
  courseId: mongoose.Schema.Types.ObjectId,
  enrolledAt: { type: Date, default: Date.now },
  progress: { type: Number, default: 0 }
});

module.exports = mongoose.model("Enrollment", enrollmentSchema);
