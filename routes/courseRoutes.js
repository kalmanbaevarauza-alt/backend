const express = require("express");
const router = express.Router();
const Course = require("../models/Course"); //  модель курса

// Получить все курсы
router.get("/", async (req, res) => {
  try {
    const courses = await Course.find();
    res.json(courses);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Создать новый курс
router.post("/", async (req, res) => {
  try {
    const { title, description, category, price, lessons } = req.body;
    const course = await Course.create({ title, description, category, price, lessons });
    res.status(201).json(course);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
