const express = require("express");
const router = express.Router();
const Enrollment = require("../models/Enrollment");

// CREATE ENROLLMENT
router.post("/", async (req, res) => {
  try {
    const enrollment = await Enrollment.create(req.body);
    res.json(enrollment);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// AGGREGATION: статистика по курсам
router.get("/statistics", async (req, res) => {
  try {
    const stats = await Enrollment.aggregate([
      {
        $group: {
          _id: "$courseId",
          totalStudents: { $sum: 1 }
        }
      }
    ]);
    res.json(stats);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
