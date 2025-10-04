import express from 'express';
import Todo from '../model/Todo.js';
import User from '../model/User.js';
import mongoose from 'mongoose';

const router = express.Router();

// Middleware to check admin
function isAdmin(req, res, next) {
  if (req.user && req.user.role === 'admin') return next();
  return res.status(403).json({ error: 'Forbidden: Admins only' });
}

// Middleware to check authentication (dummy, replace with real auth)
function isAuthenticated(req, res, next) {
  if (req.user) return next();
  return res.status(401).json({ error: 'Unauthorized' });
}

// Get all todos (admin only)
router.get('/all', isAuthenticated, isAdmin, async (req, res) => {
  const todos = await Todo.find().populate('assignedTo', 'username');
  res.json(todos);
});

// Admin report
router.get('/report', isAuthenticated, isAdmin, async (req, res) => {
  const totalTasks = await Todo.countDocuments();
  const totalUsers = await User.countDocuments();

  // Last 7 days
  const now = new Date();
  const sevenDaysAgo = new Date(now);
  sevenDaysAgo.setDate(now.getDate() - 6);
  const last7DaysTasks = await Todo.find({ createdAt: { $gte: sevenDaysAgo, $lte: now } });

  // Average tasks per user (last 7 days)
  const users = await User.find();
  const tasksPerUser = await Promise.all(users.map(async user => {
    return await Todo.countDocuments({ assignedTo: user._id, createdAt: { $gte: sevenDaysAgo, $lte: now } });
  }));
  const avgTasksPerUser = users.length > 0 ? (tasksPerUser.reduce((a, b) => a + b, 0) / users.length) : 0;

  // Status distribution
  const statusAgg = await Todo.aggregate([
    { $group: { _id: '$status', count: { $sum: 1 } } }
  ]);
  const statusDistribution = statusAgg.reduce((acc, cur) => {
    acc[cur._id] = cur.count;
    return acc;
  }, {});

  // Last 7 days vs previous 7 days
  const prev7DaysAgo = new Date(sevenDaysAgo);
  prev7DaysAgo.setDate(sevenDaysAgo.getDate() - 7);
  const prev7DaysTasks = await Todo.find({ createdAt: { $gte: prev7DaysAgo, $lt: sevenDaysAgo } });

  res.json({
    totalTasks,
    totalUsers,
    avgTasksPerUser,
    statusDistribution,
    last7Days: last7DaysTasks.length,
    prev7Days: prev7DaysTasks.length,
  });
});

export default router;
