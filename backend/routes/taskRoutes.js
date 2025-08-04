// routes/taskRoutes.js

const express = require('express');
const Task = require('./models/Task');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

// GET all tasks for a user
router.get('/', protect, async (req, res) => {
  try {
    const tasks = await Task.find({ user: req.user._id });
    res.json(tasks);
  } catch (err) {
    res.status(500).json({ message: 'Server Error' });
  }
});

// POST a new task
router.post('/', protect, async (req, res) => {
  const { title, dueDate } = req.body;
  try {
    const task = new Task({
      title,
      dueDate,
      user: req.user._id,
    });

    await task.save();
    res.status(201).json(task);
  } catch (err) {
    res.status(400).json({ message: 'Invalid task data' });
  }
});

// PUT (update) task
router.put('/:id', protect, async (req, res) => {
  const { title, completed, dueDate } = req.body;
  try {
    const task = await Task.findById(req.params.id);

    if (!task) {
      return res.status(404).json({ message: 'Task not found' });
    }

    if (task.user.toString() !== req.user._id.toString()) {
      return res.status(401).json({ message: 'Not authorized' });
    }

    task.title = title || task.title;
    task.completed = completed !== undefined ? completed : task.completed;
    task.dueDate = dueDate || task.dueDate;

    await task.save();
    res.json(task);
  } catch (err) {
    res.status(400).json({ message: 'Error updating task' });
  }
});

// DELETE task
router.delete('/:id', protect, async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);

    if (!task) {
      return res.status(404).json({ message: 'Task not found' });
    }

    if (task.user.toString() !== req.user._id.toString()) {
      return res.status(401).json({ message: 'Not authorized' });
    }

    await task.remove();
    res.json({ message: 'Task removed' });
  } catch (err) {
    res.status(500).json({ message: 'Error deleting task' });
  }
});

module.exports = router;
