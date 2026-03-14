import { Router } from 'express';
import auth from '../middleware/auth.js';
import HealthLog from '../models/HealthLog.js';
import { Transaction } from '../models/Finance.js';
import { Task, ProductivityLog } from '../models/Productivity.js';
import { Goal, Habit } from '../models/GoalsHabits.js';
import { LearningItem } from '../models/Learning.js';

const router = Router();
router.use(auth);

// Unified dashboard data + Life Score
router.get('/', async (req, res) => {
  try {
    const userId = req.userId;
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

    const [healthLogs, transactions, tasks, prodLogs, goals, habits, learningItems] = await Promise.all([
      HealthLog.find({ userId, date: { $gte: thirtyDaysAgo } }).sort({ date: -1 }),
      Transaction.find({ userId, date: { $gte: thirtyDaysAgo } }),
      Task.find({ userId }),
      ProductivityLog.find({ userId, date: { $gte: thirtyDaysAgo } }),
      Goal.find({ userId, status: 'active' }),
      Habit.find({ userId, active: true }),
      LearningItem.find({ userId }),
    ]);

    // Calculate Life Scores
    const healthScore = calculateHealthScore(healthLogs);
    const financeScore = calculateFinanceScore(transactions);
    const productivityScore = calculateProductivityScore(tasks, prodLogs);
    const goalsScore = calculateGoalsScore(goals);
    const habitsScore = calculateHabitsScore(habits);
    const learningScore = calculateLearningScore(learningItems);

    const overallScore = Math.round(
      (healthScore + financeScore + productivityScore + goalsScore + habitsScore + learningScore) / 6
    );

    res.json({
      lifeScore: {
        overall: overallScore,
        categories: {
          health: healthScore,
          finance: financeScore,
          productivity: productivityScore,
          goals: goalsScore,
          habits: habitsScore,
          learning: learningScore,
        },
      },
      quickStats: {
        tasksToday: tasks.filter(t => t.status !== 'done').length,
        activeGoals: goals.length,
        activeHabits: habits.length,
        learningInProgress: learningItems.filter(i => i.status === 'in-progress').length,
      },
      recentHealth: healthLogs[0] || null,
    });
  } catch (err) {
    res.status(500).json({ error: 'Failed to load dashboard' });
  }
});

function calculateHealthScore(logs) {
  if (logs.length === 0) return 50;
  let score = 50;
  const avgSleep = logs.reduce((s, l) => s + (l.sleep?.hours || 0), 0) / logs.length;
  if (avgSleep >= 7 && avgSleep <= 9) score += 20;
  else if (avgSleep >= 6) score += 10;
  const avgSteps = logs.reduce((s, l) => s + (l.steps || 0), 0) / logs.length;
  if (avgSteps >= 10000) score += 15;
  else if (avgSteps >= 5000) score += 8;
  const workouts = logs.filter(l => l.workout?.type).length;
  if (workouts >= 12) score += 15;
  else if (workouts >= 8) score += 10;
  else if (workouts >= 4) score += 5;
  return Math.min(100, score);
}

function calculateFinanceScore(transactions) {
  if (transactions.length === 0) return 50;
  const income = transactions.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0);
  const expenses = transactions.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0);
  if (income === 0) return 40;
  const savingsRate = (income - expenses) / income;
  if (savingsRate >= 0.3) return 90;
  if (savingsRate >= 0.2) return 80;
  if (savingsRate >= 0.1) return 65;
  if (savingsRate >= 0) return 50;
  return 30;
}

function calculateProductivityScore(tasks, logs) {
  let score = 50;
  const completed = tasks.filter(t => t.status === 'done').length;
  const total = tasks.length || 1;
  score += Math.round((completed / total) * 25);
  if (logs.length > 0) {
    const avgProd = logs.reduce((s, l) => s + (l.productivityScore || 0), 0) / logs.length;
    score += Math.round(avgProd / 4);
  }
  return Math.min(100, score);
}

function calculateGoalsScore(goals) {
  if (goals.length === 0) return 50;
  const avgProgress = goals.reduce((s, g) => {
    if (g.targetValue && g.targetValue > 0) return s + (g.currentValue / g.targetValue);
    const completedMilestones = g.milestones?.filter(m => m.completed).length || 0;
    const totalMilestones = g.milestones?.length || 1;
    return s + (completedMilestones / totalMilestones);
  }, 0) / goals.length;
  return Math.min(100, Math.round(40 + avgProgress * 60));
}

function calculateHabitsScore(habits) {
  if (habits.length === 0) return 50;
  const avgStreak = habits.reduce((s, h) => s + h.streak, 0) / habits.length;
  if (avgStreak >= 30) return 95;
  if (avgStreak >= 21) return 85;
  if (avgStreak >= 14) return 75;
  if (avgStreak >= 7) return 65;
  if (avgStreak >= 3) return 55;
  return 45;
}

function calculateLearningScore(items) {
  if (items.length === 0) return 50;
  const completed = items.filter(i => i.status === 'completed').length;
  const inProgress = items.filter(i => i.status === 'in-progress').length;
  return Math.min(100, 40 + completed * 10 + inProgress * 5);
}

export default router;
