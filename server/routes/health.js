import { Router } from 'express';
import HealthLog from '../models/HealthLog.js';
import auth from '../middleware/auth.js';

const router = Router();
router.use(auth);

router.get('/', async (req, res) => {
  try {
    const { start, end, limit = 30 } = req.query;
    const query = { userId: req.userId };
    if (start || end) {
      query.date = {};
      if (start) query.date.$gte = new Date(start);
      if (end) query.date.$lte = new Date(end);
    }
    const logs = await HealthLog.find(query).sort({ date: -1 }).limit(Number(limit));
    res.json(logs);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch health logs' });
  }
});

router.post('/', async (req, res) => {
  try {
    const log = await HealthLog.create({ ...req.body, userId: req.userId });
    res.status(201).json(log);
  } catch (err) {
    res.status(500).json({ error: 'Failed to create health log' });
  }
});

router.put('/:id', async (req, res) => {
  try {
    const log = await HealthLog.findOneAndUpdate(
      { _id: req.params.id, userId: req.userId },
      req.body,
      { new: true }
    );
    if (!log) return res.status(404).json({ error: 'Log not found' });
    res.json(log);
  } catch (err) {
    res.status(500).json({ error: 'Failed to update health log' });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    const log = await HealthLog.findOneAndDelete({ _id: req.params.id, userId: req.userId });
    if (!log) return res.status(404).json({ error: 'Log not found' });
    res.json({ message: 'Deleted' });
  } catch (err) {
    res.status(500).json({ error: 'Failed to delete health log' });
  }
});

// Summary endpoint
router.get('/summary', async (req, res) => {
  try {
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
    const logs = await HealthLog.find({
      userId: req.userId,
      date: { $gte: thirtyDaysAgo },
    }).sort({ date: -1 });

    const avgSleep = logs.reduce((s, l) => s + (l.sleep?.hours || 0), 0) / (logs.length || 1);
    const avgSteps = logs.reduce((s, l) => s + (l.steps || 0), 0) / (logs.length || 1);
    const avgStress = logs.reduce((s, l) => s + (l.stress || 0), 0) / (logs.length || 1);
    const totalWorkouts = logs.filter(l => l.workout?.type).length;

    res.json({
      period: '30 days',
      totalLogs: logs.length,
      averages: {
        sleep: Math.round(avgSleep * 10) / 10,
        steps: Math.round(avgSteps),
        stress: Math.round(avgStress * 10) / 10,
      },
      totalWorkouts,
      latestLog: logs[0] || null,
    });
  } catch (err) {
    res.status(500).json({ error: 'Failed to get summary' });
  }
});

export default router;
