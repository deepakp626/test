import express from 'express';
import Todo from '../model/Todo.js';
import mongoose from 'mongoose';

const router = express.Router();

// Middleware to check authentication (dummy, replace with real auth)
function isAuthenticated(req, res, next) {
  if (req.user) return next();
  return res.status(401).json({ error: 'Unauthorized' });
}

// Get all todos for the logged-in user
router.get('/', isAuthenticated, async (req, res) => {
  const todos = await Todo.find({ assignedTo: req.user._id });
  res.json(todos);
});

// Add a new todo
router.post('/', isAuthenticated, async (req, res) => {
  const { text, due, category, status, priority } = req.body;
  const todo = new Todo({
    text,
    due,
    category,
    status,
    priority,
    assignedTo: req.user._id,
  });
  await todo.save();
  res.status(201).json(todo);
});

// Update a todo
router.put('/:id', isAuthenticated, async (req, res) => {
  const { text, due, category, status, priority } = req.body;
  const todo = await Todo.findOneAndUpdate(
    { _id: req.params.id, assignedTo: req.user._id },
    { text, due, category, status, priority },
    { new: true }
  );
  if (!todo) return res.status(404).json({ error: 'Not found' });
  res.json(todo);
});

// Delete a todo
router.delete('/:id', isAuthenticated, async (req, res) => {
  const todo = await Todo.findOneAndDelete({ _id: req.params.id, assignedTo: req.user._id });
  if (!todo) return res.status(404).json({ error: 'Not found' });
  res.json({ success: true });
});

export default router;
