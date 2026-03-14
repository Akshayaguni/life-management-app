import { Router } from 'express';
import { Transaction, FinancialGoal } from '../models/Finance.js';
import auth from '../middleware/auth.js';

const router = Router();
router.use(auth);

// Transactions
router.get('/transactions', async (req, res) => {
  try {
    const { start, end, type, limit = 50 } = req.query;
    const query = { userId: req.userId };
    if (type) query.type = type;
    if (start || end) {
      query.date = {};
      if (start) query.date.$gte = new Date(start);
      if (end) query.date.$lte = new Date(end);
    }
    const transactions = await Transaction.find(query).sort({ date: -1 }).limit(Number(limit));
    res.json(transactions);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch transactions' });
  }
});

router.post('/transactions', async (req, res) => {
  try {
    const tx = await Transaction.create({ ...req.body, userId: req.userId });
    res.status(201).json(tx);
  } catch (err) {
    res.status(500).json({ error: 'Failed to create transaction' });
  }
});

router.delete('/transactions/:id', async (req, res) => {
  try {
    await Transaction.findOneAndDelete({ _id: req.params.id, userId: req.userId });
    res.json({ message: 'Deleted' });
  } catch (err) {
    res.status(500).json({ error: 'Failed to delete transaction' });
  }
});

// Financial summary
router.get('/summary', async (req, res) => {
  try {
    const now = new Date();
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    const transactions = await Transaction.find({
      userId: req.userId,
      date: { $gte: startOfMonth },
    });
    const income = transactions.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0);
    const expenses = transactions.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0);
    const categories = {};
    transactions.filter(t => t.type === 'expense').forEach(t => {
      categories[t.category] = (categories[t.category] || 0) + t.amount;
    });
    res.json({
      month: now.toLocaleString('default', { month: 'long', year: 'numeric' }),
      income,
      expenses,
      savings: income - expenses,
      savingsRate: income > 0 ? Math.round(((income - expenses) / income) * 100) : 0,
      categoryBreakdown: categories,
    });
  } catch (err) {
    res.status(500).json({ error: 'Failed to get finance summary' });
  }
});

// Financial Goals
router.get('/goals', async (req, res) => {
  try {
    const goals = await FinancialGoal.find({ userId: req.userId });
    res.json(goals);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch financial goals' });
  }
});

router.post('/goals', async (req, res) => {
  try {
    const goal = await FinancialGoal.create({ ...req.body, userId: req.userId });
    res.status(201).json(goal);
  } catch (err) {
    res.status(500).json({ error: 'Failed to create financial goal' });
  }
});

router.patch('/goals/:id', async (req, res) => {
  try {
    const goal = await FinancialGoal.findOneAndUpdate(
      { _id: req.params.id, userId: req.userId },
      req.body,
      { new: true }
    );
    res.json(goal);
  } catch (err) {
    res.status(500).json({ error: 'Failed to update financial goal' });
  }
});

export default router;
