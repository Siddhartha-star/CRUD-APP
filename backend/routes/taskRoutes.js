import express from "express";
import Task from "../models/Task.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// Create task
router.post("/", protect, async (req, res) => {
  const { title, description } = req.body;
  try {
    const task = await Task.create({ title, description, user: req.user._id });
    res.status(201).json(task);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get all tasks for user
router.get("/", protect, async (req, res) => {
  const tasks = await Task.find({ user: req.user._id });
  res.json(tasks);
});

// Update task
router.put("/:id", protect, async (req, res) => {
  const { title, description, status } = req.body;
  const updatedTask = await Task.findByIdAndUpdate(
    req.params.id,
    { title, description, status },
    { new: true }
  );
  res.json(updatedTask);
});

// Delete task
router.delete("/:id", protect, async (req, res) => {
  await Task.findByIdAndDelete(req.params.id);
  res.json({ message: "Task deleted" });
});

export default router;
