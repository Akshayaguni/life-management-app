import { Router } from 'express';
import { Habit } from '../models/GoalsHabits.js';
import auth from '../middleware/auth.js';

const router = Router();
router.use(auth);

router.get('/', async (req, res) => {
  try {
    const habits = await Habit.find({ userId: req.userId, active: true });
    res.json(habits);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch habits' });
  }
});

router.post('/', async (req, res) => {
  try {
    const habit = await Habit.create({ ...req.body, userId: req.userId });
    res.status(201).json(habit);
  } catch (err) {
    res.status(500).json({ error: 'Failed to create habit' });
  }
});

router.patch('/:id', async (req, res) => {
  try {
    const habit = await Habit.findOneAndUpdate(
      { _id: req.params.id, userId: req.userId },
      req.body,
      { new: true }
    );
    if (!habit) return res.status(404).json({ error: 'Habit not found' });
    res.json(habit);
  } catch (err) {
    res.status(500).json({ error: 'Failed to update habit' });
  }
});

// Log a habit completion
router.post('/:id/complete', async (req, res) => {
  try {
    const habit = await Habit.findOne({ _id: req.params.id, userId: req.userId });
    if (!habit) return res.status(404).json({ error: 'Habit not found' });

    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const alreadyDone = habit.completions.some(c => {
      const d = new Date(c.date);
      d.setHours(0, 0, 0, 0);
      return d.getTime() === today.getTime();
    });

    if (!alreadyDone) {
      habit.completions.push({ date: new Date(), value: req.body.value || 1 });
      habit.streak += 1;
      if (habit.streak > habit.bestStreak) habit.bestStreak = habit.streak;
    }
    await habit.save();
    res.json(habit);
  } catch (err) {
    res.status(500).json({ error: 'Failed to complete habit' });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    await Habit.findOneAndUpdate({ _id: req.params.id, userId: req.userId }, { active: false });
    res.json({ message: 'Deactivated' });
  } catch (err) {
    res.status(500).json({ error: 'Failed to delete habit' });
  }
});

export default router;
