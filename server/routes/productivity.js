import { Router } from 'express';
import { Task, ProductivityLog } from '../models/Productivity.js';
import auth from '../middleware/auth.js';

const router = Router();
router.use(auth);

// Tasks
router.get('/tasks', async (req, res) => {
  try {
    const { status, priority, project } = req.query;
    const query = { userId: req.userId };
    if (status) query.status = status;
    if (priority) query.priority = priority;
    if (project) query.project = project;
    const tasks = await Task.find(query).sort({ createdAt: -1 });
    res.json(tasks);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch tasks' });
  }
});

router.post('/tasks', async (req, res) => {
  try {
    const task = await Task.create({ ...req.body, userId: req.userId });
    res.status(201).json(task);
  } catch (err) {
    res.status(500).json({ error: 'Failed to create task' });
  }
});

router.patch('/tasks/:id', async (req, res) => {
  try {
    if (req.body.status === 'done' && !req.body.completedAt) {
      req.body.completedAt = new Date();
    }
    const task = await Task.findOneAndUpdate(
      { _id: req.params.id, userId: req.userId },
      req.body,
      { new: true }
    );
    if (!task) return res.status(404).json({ error: 'Task not found' });
    res.json(task);
  } catch (err) {
    res.status(500).json({ error: 'Failed to update task' });
  }
});

router.delete('/tasks/:id', async (req, res) => {
  try {
    await Task.findOneAndDelete({ _id: req.params.id, userId: req.userId });
    res.json({ message: 'Deleted' });
  } catch (err) {
    res.status(500).json({ error: 'Failed to delete task' });
  }
});

// Productivity logs
router.get('/logs', async (req, res) => {
  try {
    const { limit = 30 } = req.query;
    const logs = await ProductivityLog.find({ userId: req.userId }).sort({ date: -1 }).limit(Number(limit));
    res.json(logs);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch productivity logs' });
  }
});

router.post('/logs', async (req, res) => {
  try {
    const log = await ProductivityLog.create({ ...req.body, userId: req.userId });
    res.status(201).json(log);
  } catch (err) {
    res.status(500).json({ error: 'Failed to create productivity log' });
  }
});

// Summary
router.get('/summary', async (req, res) => {
  try {
    const tasks = await Task.find({ userId: req.userId });
    const todo = tasks.filter(t => t.status === 'todo').length;
    const inProgress = tasks.filter(t => t.status === 'in-progress').length;
    const done = tasks.filter(t => t.status === 'done').length;

    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
    const recentLogs = await ProductivityLog.find({
      userId: req.userId,
      date: { $gte: sevenDaysAgo },
    });
    const avgProductivity = recentLogs.reduce((s, l) => s + (l.productivityScore || 0), 0) / (recentLogs.length || 1);

    res.json({
      tasks: { todo, inProgress, done, total: tasks.length },
      weeklyAvgProductivity: Math.round(avgProductivity),
      recentLogs,
    });
  } catch (err) {
    res.status(500).json({ error: 'Failed to get productivity summary' });
  }
});

export default router;
