import { Router } from 'express';
import { LearningItem, StudyLog } from '../models/Learning.js';
import auth from '../middleware/auth.js';

const router = Router();
router.use(auth);

router.get('/items', async (req, res) => {
  try {
    const { status, type } = req.query;
    const query = { userId: req.userId };
    if (status) query.status = status;
    if (type) query.type = type;
    const items = await LearningItem.find(query).sort({ createdAt: -1 });
    res.json(items);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch learning items' });
  }
});

router.post('/items', async (req, res) => {
  try {
    const item = await LearningItem.create({ ...req.body, userId: req.userId });
    res.status(201).json(item);
  } catch (err) {
    res.status(500).json({ error: 'Failed to create learning item' });
  }
});

router.patch('/items/:id', async (req, res) => {
  try {
    const item = await LearningItem.findOneAndUpdate(
      { _id: req.params.id, userId: req.userId },
      req.body,
      { new: true }
    );
    if (!item) return res.status(404).json({ error: 'Item not found' });
    res.json(item);
  } catch (err) {
    res.status(500).json({ error: 'Failed to update learning item' });
  }
});

router.delete('/items/:id', async (req, res) => {
  try {
    await LearningItem.findOneAndDelete({ _id: req.params.id, userId: req.userId });
    res.json({ message: 'Deleted' });
  } catch (err) {
    res.status(500).json({ error: 'Failed to delete learning item' });
  }
});

// Study logs
router.get('/logs', async (req, res) => {
  try {
    const { limit = 30 } = req.query;
    const logs = await StudyLog.find({ userId: req.userId }).sort({ date: -1 }).limit(Number(limit));
    res.json(logs);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch study logs' });
  }
});

router.post('/logs', async (req, res) => {
  try {
    const log = await StudyLog.create({ ...req.body, userId: req.userId });
    // Update learning item hours if linked
    if (log.learningItemId) {
      await LearningItem.findByIdAndUpdate(log.learningItemId, {
        $inc: { loggedHours: log.minutes / 60 },
      });
    }
    res.status(201).json(log);
  } catch (err) {
    res.status(500).json({ error: 'Failed to create study log' });
  }
});

// Summary
router.get('/summary', async (req, res) => {
  try {
    const items = await LearningItem.find({ userId: req.userId });
    const completed = items.filter(i => i.status === 'completed').length;
    const inProgress = items.filter(i => i.status === 'in-progress').length;
    const totalHours = items.reduce((s, i) => s + (i.loggedHours || 0), 0);

    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
    const recentLogs = await StudyLog.find({ userId: req.userId, date: { $gte: thirtyDaysAgo } });
    const monthlyMinutes = recentLogs.reduce((s, l) => s + l.minutes, 0);

    res.json({
      totalItems: items.length,
      completed,
      inProgress,
      totalHoursLogged: Math.round(totalHours * 10) / 10,
      monthlyStudyMinutes: monthlyMinutes,
      monthlyStudyHours: Math.round(monthlyMinutes / 60 * 10) / 10,
    });
  } catch (err) {
    res.status(500).json({ error: 'Failed to get learning summary' });
  }
});

export default router;
