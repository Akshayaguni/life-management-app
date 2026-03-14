import OpenAI from 'openai';
import dotenv from 'dotenv';
dotenv.config();

let openai = null;
if (process.env.OPENAI_API_KEY && process.env.OPENAI_API_KEY !== 'your_openai_api_key_here') {
  openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
}

const SYSTEM_PROMPT = `You are an AI life assistant embedded in a Life Dashboard application. Your role is to help users optimize their life across health, finances, productivity, goals, learning, and habits. Be concise, actionable, and encouraging. Provide specific advice based on the context given. Keep responses under 200 words unless the user asks for detailed analysis.`;

export async function getAIResponse(message, context, userName) {
  if (!openai) {
    return getFallbackChatResponse(message, userName);
  }
  const completion = await openai.chat.completions.create({
    model: 'gpt-3.5-turbo',
    messages: [
      { role: 'system', content: SYSTEM_PROMPT },
      { role: 'system', content: `User's name: ${userName}. Context: ${JSON.stringify(context || {})}` },
      { role: 'user', content: message },
    ],
    max_tokens: 500,
    temperature: 0.7,
  });
  return completion.choices[0].message.content;
}

export async function generateDailySummary(userId, userName) {
  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening';

  if (!openai) {
    return {
      greeting: `${greeting}, ${userName}!`,
      sleepAnalysis: "Track your sleep to receive personalized analysis. The recommended amount is 7-9 hours.",
      productivityTip: "Start with your most important task. Research shows willpower is highest in the morning.",
      priorities: ["Set your top 3 priorities for today", "Review yesterday's unfinished tasks", "Block focused work time"],
      habitReminders: ["Complete your daily habits", "Stay hydrated throughout the day", "Take movement breaks"],
      motivation: "Consistency beats intensity. Show up every day, even if it's just for 5 minutes.",
      energyLevel: "moderate",
      recommendedFocus: "balanced",
    };
  }

  const completion = await openai.chat.completions.create({
    model: 'gpt-3.5-turbo',
    messages: [
      { role: 'system', content: `${SYSTEM_PROMPT}\nGenerate a daily summary for a user named ${userName}. Return a JSON object with: greeting, sleepAnalysis, productivityTip, priorities (array of 3), habitReminders (array of 3), motivation, energyLevel (low/moderate/high), recommendedFocus (deep-work/balanced/light-tasks).` },
      { role: 'user', content: `Generate my daily summary. Current time: ${new Date().toLocaleString()}` },
    ],
    max_tokens: 500,
    temperature: 0.8,
  });

  try {
    return JSON.parse(completion.choices[0].message.content);
  } catch {
    return { greeting: `${greeting}, ${userName}!`, message: completion.choices[0].message.content };
  }
}

export async function generateDailyPlan(userId) {
  return null; // Falls through to default plan in route
}

export async function detectPatterns(userId) {
  return null; // Falls through to default patterns in route
}

function getFallbackChatResponse(message, userName) {
  const lower = message.toLowerCase();
  if (lower.includes('hello') || lower.includes('hi') || lower.includes('hey')) {
    return `Hello ${userName}! I'm your AI life assistant. I can help with health, productivity, finances, goals, and learning. What would you like to work on today?`;
  }
  if (lower.includes('sleep')) return "Quality sleep is foundational. Aim for 7-9 hours, keep a consistent schedule, avoid screens 1 hour before bed, and keep your room cool and dark.";
  if (lower.includes('productive') || lower.includes('focus')) return "Try time-blocking your day. Start with 90-minute deep work sessions in the morning when focus is highest. Use the Pomodoro technique for sustained concentration.";
  if (lower.includes('exercise') || lower.includes('workout') || lower.includes('fitness')) return "Consistency matters more than intensity. Aim for 150 minutes of moderate exercise per week. Mix cardio with strength training for the best results.";
  if (lower.includes('budget') || lower.includes('save') || lower.includes('money') || lower.includes('spend')) return "Follow the 50/30/20 rule: 50% for needs, 30% for wants, 20% for savings. Track every expense for a month to discover spending patterns.";
  if (lower.includes('goal')) return "Use the SMART framework: Specific, Measurable, Achievable, Relevant, Time-bound. Break big goals into weekly milestones and review progress every Sunday.";
  if (lower.includes('habit')) return "Start small — habit stacking works great. Attach new habits to existing ones. It takes about 66 days to form a habit. Track your streaks to stay motivated.";
  if (lower.includes('learn') || lower.includes('study') || lower.includes('read')) return "Active recall and spaced repetition are the most effective learning techniques. Study in 45-minute sessions, then take a break. Teach what you learn to deepen understanding.";
  if (lower.includes('stress') || lower.includes('anxious') || lower.includes('overwhelm')) return "Try the 4-7-8 breathing technique: inhale for 4 seconds, hold for 7, exhale for 8. Regular meditation and exercise are proven stress reducers.";
  if (lower.includes('motivat')) return "Motivation follows action, not the other way around. Start with just 2 minutes of the task. Once you begin, momentum builds naturally.";
  return `I'm your AI life assistant, ${userName}. I can help with:\n• Health & wellness advice\n• Productivity optimization\n• Financial guidance\n• Goal setting & tracking\n• Learning strategies\n• Habit building\n\nWhat area would you like to focus on?`;
}
