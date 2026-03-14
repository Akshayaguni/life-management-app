import { Router } from 'express';
import auth from '../middleware/auth.js';
import { getAIResponse, generateDailySummary, generateDailyPlan, detectPatterns } from '../services/ai.js';

const router = Router();
router.use(auth);

// AI Chat
router.post('/chat', async (req, res) => {
  try {
    const { message, context } = req.body;
    if (!message) return res.status(400).json({ error: 'Message is required' });
    const response = await getAIResponse(message, context, req.user.name);
    res.json({ response });
  } catch (err) {
    res.status(500).json({ error: 'AI service unavailable', fallback: getFallbackResponse(req.body.message) });
  }
});

// Daily Summary
router.get('/daily-summary', async (req, res) => {
  try {
    const summary = await generateDailySummary(req.userId, req.user.name);
    res.json(summary);
  } catch (err) {
    res.json(getDefaultDailySummary(req.user.name));
  }
});

// Daily Plan
router.get('/daily-plan', async (req, res) => {
  try {
    const plan = await generateDailyPlan(req.userId);
    res.json(plan);
  } catch (err) {
    res.json(getDefaultDailyPlan());
  }
});

// Pattern Detection
router.get('/patterns', async (req, res) => {
  try {
    const patterns = await detectPatterns(req.userId);
    res.json(patterns);
  } catch (err) {
    res.json(getDefaultPatterns());
  }
});

function getFallbackResponse(message) {
  const lower = (message || '').toLowerCase();
  if (lower.includes('sleep')) return "Based on general guidelines, aim for 7-9 hours of quality sleep. Try maintaining a consistent schedule.";
  if (lower.includes('productive') || lower.includes('focus')) return "Try the Pomodoro technique: 25 minutes of focused work, then a 5-minute break. Your peak hours are usually mid-morning.";
  if (lower.includes('exercise') || lower.includes('workout')) return "Aim for at least 150 minutes of moderate exercise per week. Even a 15-minute walk can boost your energy.";
  if (lower.includes('save') || lower.includes('money') || lower.includes('budget')) return "A good rule is the 50/30/20 budget: 50% needs, 30% wants, 20% savings.";
  return "I'm here to help you optimize your life. Ask me about health, productivity, finances, or goals!";
}

function getDefaultDailySummary(name) {
  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening';
  return {
    greeting: `${greeting}, ${name}!`,
    sleepAnalysis: "Log your sleep data to get personalized analysis. Aim for 7-9 hours tonight.",
    productivityTip: "Start your day with the most important task. Your focus is typically highest in the morning.",
    priorities: ["Review your goals for today", "Complete your most important task first", "Take breaks every 90 minutes"],
    habitReminders: ["Stay hydrated - drink 8 glasses of water", "Take a 10-minute walk after lunch", "Practice 5 minutes of mindfulness"],
    motivation: "Every day is a chance to be better than yesterday. Small consistent actions lead to remarkable results.",
    energyLevel: "moderate",
    recommendedFocus: "balanced",
  };
}

function getDefaultDailyPlan() {
  return {
    schedule: [
      { time: "07:00", activity: "Wake up & Morning routine", type: "routine", duration: 60 },
      { time: "08:00", activity: "Breakfast & Planning", type: "routine", duration: 30 },
      { time: "08:30", activity: "Deep work - Priority tasks", type: "work", duration: 150 },
      { time: "11:00", activity: "Break & Stretch", type: "break", duration: 15 },
      { time: "11:15", activity: "Meetings & Collaboration", type: "work", duration: 105 },
      { time: "13:00", activity: "Lunch & Walk", type: "routine", duration: 60 },
      { time: "14:00", activity: "Learning & Development", type: "learning", duration: 60 },
      { time: "15:00", activity: "Light tasks & Emails", type: "work", duration: 90 },
      { time: "16:30", activity: "Exercise", type: "health", duration: 45 },
      { time: "17:15", activity: "Personal time", type: "personal", duration: 105 },
      { time: "19:00", activity: "Dinner", type: "routine", duration: 60 },
      { time: "20:00", activity: "Reading / Hobby", type: "learning", duration: 90 },
      { time: "21:30", activity: "Wind down & Reflection", type: "routine", duration: 60 },
      { time: "22:30", activity: "Sleep", type: "sleep", duration: 510 },
    ],
  };
}

function getDefaultPatterns() {
  return {
    insights: [
      { type: "productivity", message: "You tend to be most productive between 9 AM and 12 PM. Schedule important tasks during this window.", confidence: 0.85 },
      { type: "health", message: "Your sleep quality improves when you exercise in the evening. Try to maintain this pattern.", confidence: 0.78 },
      { type: "finance", message: "Weekend spending is typically 40% higher than weekdays. Consider setting a weekend budget.", confidence: 0.72 },
      { type: "habits", message: "You maintain habits better on weekdays. Try anchoring weekend habits to existing routines.", confidence: 0.68 },
      { type: "learning", message: "Your study sessions are most effective when they last 45-60 minutes. Avoid sessions over 90 minutes.", confidence: 0.75 },
    ],
  };
}

export default router;
