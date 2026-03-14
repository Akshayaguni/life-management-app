// Demo data for the dashboard when no backend is connected

const today = new Date();
const daysAgo = (n) => {
  const d = new Date(today);
  d.setDate(d.getDate() - n);
  return d.toISOString().split('T')[0];
};

export const demoUser = {
  name: 'Alex Johnson',
  email: 'alex@example.com',
  preferences: {
    wakeUpTime: '07:00',
    sleepTime: '23:00',
    workStartTime: '09:00',
    workEndTime: '17:00',
  },
};

export const demoDailySummary = () => {
  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening';
  return {
    greeting: `${greeting}, Alex!`,
    sleepAnalysis: "You averaged 6.8 hours of sleep this week. That's slightly below optimal. Try to go to bed 30 minutes earlier tonight.",
    productivityTip: "Your peak focus window is 9-11 AM. Schedule your most important task during this time.",
    priorities: [
      "Complete project proposal draft",
      "Review quarterly financial report",
      "30 minutes of focused learning",
    ],
    habitReminders: [
      "Morning meditation – 10 minutes",
      "Drink 8 glasses of water",
      "Evening exercise – 30 min walk",
    ],
    motivation: "You've completed 73% of your weekly goals. Keep the momentum going – consistency builds success!",
    energyLevel: "moderate",
    recommendedFocus: "deep-work",
  };
};

export const demoHealthData = Array.from({ length: 30 }, (_, i) => ({
  _id: `health-${i}`,
  date: daysAgo(29 - i),
  sleep: {
    hours: 5.5 + Math.random() * 3,
    quality: ['fair', 'good', 'good', 'excellent'][Math.floor(Math.random() * 4)],
  },
  steps: 3000 + Math.floor(Math.random() * 10000),
  calories: { consumed: 1800 + Math.floor(Math.random() * 800), burned: 200 + Math.floor(Math.random() * 500) },
  workout: i % 3 === 0 ? { type: ['Running', 'Yoga', 'Gym', 'Swimming'][Math.floor(Math.random() * 4)], duration: 30 + Math.floor(Math.random() * 60), intensity: ['low', 'medium', 'high'][Math.floor(Math.random() * 3)] } : null,
  stress: 3 + Math.floor(Math.random() * 5),
  water: 4 + Math.floor(Math.random() * 6),
  mood: ['neutral', 'good', 'good', 'great', 'great'][Math.floor(Math.random() * 5)],
}));

export const demoFinanceSummary = {
  month: 'March 2026',
  income: 8500,
  expenses: 5200,
  savings: 3300,
  savingsRate: 39,
  categoryBreakdown: {
    Housing: 1800,
    Food: 650,
    Transport: 350,
    Entertainment: 280,
    Shopping: 520,
    Utilities: 200,
    Health: 180,
    Education: 320,
    Subscriptions: 120,
    Other: 780,
  },
};

export const demoTransactions = [
  { _id: 't1', date: daysAgo(0), type: 'expense', category: 'Food', amount: 32, description: 'Groceries' },
  { _id: 't2', date: daysAgo(0), type: 'expense', category: 'Transport', amount: 15, description: 'Uber ride' },
  { _id: 't3', date: daysAgo(1), type: 'income', category: 'Salary', amount: 4250, description: 'Bi-weekly pay' },
  { _id: 't4', date: daysAgo(1), type: 'expense', category: 'Entertainment', amount: 45, description: 'Movie & dinner' },
  { _id: 't5', date: daysAgo(2), type: 'expense', category: 'Shopping', amount: 89, description: 'New running shoes' },
  { _id: 't6', date: daysAgo(3), type: 'expense', category: 'Subscriptions', amount: 15, description: 'Spotify Premium' },
  { _id: 't7', date: daysAgo(4), type: 'expense', category: 'Health', amount: 50, description: 'Gym membership' },
  { _id: 't8', date: daysAgo(5), type: 'expense', category: 'Food', amount: 28, description: 'Restaurant lunch' },
];

export const demoTasks = [
  { _id: 'task1', title: 'Complete project proposal', status: 'in-progress', priority: 'high', project: 'Work', dueDate: daysAgo(-1), estimatedMinutes: 120 },
  { _id: 'task2', title: 'Review quarterly report', status: 'todo', priority: 'high', project: 'Work', dueDate: daysAgo(-2), estimatedMinutes: 60 },
  { _id: 'task3', title: 'Schedule dentist appointment', status: 'todo', priority: 'medium', project: 'Personal', dueDate: daysAgo(-5) },
  { _id: 'task4', title: 'Update portfolio website', status: 'todo', priority: 'medium', project: 'Personal', dueDate: daysAgo(-7), estimatedMinutes: 180 },
  { _id: 'task5', title: 'Prepare presentation slides', status: 'in-progress', priority: 'urgent', project: 'Work', dueDate: daysAgo(0), estimatedMinutes: 90 },
  { _id: 'task6', title: 'Read 2 chapters of AI book', status: 'todo', priority: 'low', project: 'Learning', estimatedMinutes: 45 },
  { _id: 'task7', title: 'Grocery shopping', status: 'done', priority: 'medium', project: 'Personal', completedAt: daysAgo(0) },
  { _id: 'task8', title: 'Send client follow-up email', status: 'done', priority: 'high', project: 'Work', completedAt: daysAgo(1) },
];

export const demoGoals = [
  { _id: 'g1', title: 'Run a half marathon', category: 'fitness', targetValue: 21, currentValue: 12, unit: 'km', deadline: '2026-06-01', status: 'active', milestones: [{ title: '5K run', completed: true }, { title: '10K run', completed: true }, { title: '15K run', completed: false }, { title: '21K run', completed: false }] },
  { _id: 'g2', title: 'Save $10,000 emergency fund', category: 'financial', targetValue: 10000, currentValue: 6800, unit: '$', deadline: '2026-12-31', status: 'active', milestones: [{ title: '$2,500', completed: true }, { title: '$5,000', completed: true }, { title: '$7,500', completed: false }, { title: '$10,000', completed: false }] },
  { _id: 'g3', title: 'Learn Machine Learning', category: 'learning', targetValue: 100, currentValue: 45, unit: 'hours', deadline: '2026-09-01', status: 'active', milestones: [{ title: 'Complete linear algebra course', completed: true }, { title: 'Finish ML course', completed: false }, { title: 'Build 3 projects', completed: false }] },
  { _id: 'g4', title: 'Read 24 books this year', category: 'personal', targetValue: 24, currentValue: 7, unit: 'books', deadline: '2026-12-31', status: 'active', milestones: [] },
  { _id: 'g5', title: 'Launch side business', category: 'business', targetValue: 100, currentValue: 35, unit: '%', deadline: '2026-08-01', status: 'active', milestones: [{ title: 'Market research', completed: true }, { title: 'MVP built', completed: true }, { title: 'Beta launch', completed: false }, { title: 'Official launch', completed: false }] },
];

export const demoHabits = [
  { _id: 'h1', name: 'Morning Meditation', category: 'mindfulness', streak: 15, bestStreak: 22, frequency: 'daily', targetPerDay: 1, unit: 'session', color: '#a855f7', completions: Array.from({ length: 15 }, (_, i) => ({ date: daysAgo(i), value: 1 })) },
  { _id: 'h2', name: 'Read 30 minutes', category: 'learning', streak: 8, bestStreak: 30, frequency: 'daily', targetPerDay: 30, unit: 'minutes', color: '#6366f1', completions: Array.from({ length: 8 }, (_, i) => ({ date: daysAgo(i), value: 30 })) },
  { _id: 'h3', name: 'Exercise', category: 'fitness', streak: 5, bestStreak: 14, frequency: 'daily', targetPerDay: 1, unit: 'session', color: '#22c55e', completions: Array.from({ length: 5 }, (_, i) => ({ date: daysAgo(i), value: 1 })) },
  { _id: 'h4', name: 'Drink 8 glasses of water', category: 'health', streak: 20, bestStreak: 45, frequency: 'daily', targetPerDay: 8, unit: 'glasses', color: '#00d4ff', completions: Array.from({ length: 20 }, (_, i) => ({ date: daysAgo(i), value: 8 })) },
  { _id: 'h5', name: 'Journal', category: 'mindfulness', streak: 3, bestStreak: 12, frequency: 'daily', targetPerDay: 1, unit: 'entry', color: '#ec4899', completions: Array.from({ length: 3 }, (_, i) => ({ date: daysAgo(i), value: 1 })) },
  { _id: 'h6', name: 'No phone after 10 PM', category: 'health', streak: 0, bestStreak: 7, frequency: 'daily', targetPerDay: 1, unit: 'day', color: '#f97316', completions: [] },
];

export const demoLearningItems = [
  { _id: 'l1', title: 'Machine Learning Specialization', type: 'course', category: 'AI/ML', platform: 'Coursera', progress: 65, totalHours: 80, loggedHours: 52, status: 'in-progress' },
  { _id: 'l2', title: 'Atomic Habits by James Clear', type: 'book', category: 'Self-improvement', progress: 100, totalHours: 6, loggedHours: 6, status: 'completed', rating: 5 },
  { _id: 'l3', title: 'System Design Interview', type: 'course', category: 'Engineering', platform: 'YouTube', progress: 30, totalHours: 20, loggedHours: 6, status: 'in-progress' },
  { _id: 'l4', title: 'The Psychology of Money', type: 'book', category: 'Finance', progress: 45, totalHours: 5, loggedHours: 2.3, status: 'in-progress' },
  { _id: 'l5', title: 'React Advanced Patterns', type: 'course', category: 'Frontend', platform: 'Udemy', progress: 100, totalHours: 12, loggedHours: 12, status: 'completed', rating: 4 },
  { _id: 'l6', title: 'Deep Work by Cal Newport', type: 'book', category: 'Productivity', progress: 0, totalHours: 5, loggedHours: 0, status: 'not-started' },
];

export const demoLearningSummary = {
  totalItems: 6,
  completed: 2,
  inProgress: 3,
  totalHoursLogged: 78.3,
  monthlyStudyMinutes: 1820,
  monthlyStudyHours: 30.3,
};

export const demoProductivityData = Array.from({ length: 7 }, (_, i) => ({
  date: daysAgo(6 - i),
  day: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'][i],
  focusMinutes: 120 + Math.floor(Math.random() * 180),
  meetingMinutes: 30 + Math.floor(Math.random() * 90),
  tasksCompleted: 2 + Math.floor(Math.random() * 6),
  productivityScore: 50 + Math.floor(Math.random() * 45),
}));

export const demoDailyPlan = {
  schedule: [
    { time: '07:00', activity: 'Wake up & Morning routine', type: 'routine', duration: 60 },
    { time: '08:00', activity: 'Meditation & Breakfast', type: 'routine', duration: 30 },
    { time: '08:30', activity: 'Deep work – Project proposal', type: 'work', duration: 150 },
    { time: '11:00', activity: 'Break & Stretch', type: 'break', duration: 15 },
    { time: '11:15', activity: 'Team standup & Emails', type: 'work', duration: 45 },
    { time: '12:00', activity: 'Review quarterly report', type: 'work', duration: 60 },
    { time: '13:00', activity: 'Lunch & Walk', type: 'routine', duration: 60 },
    { time: '14:00', activity: 'ML Course – Chapter 8', type: 'learning', duration: 60 },
    { time: '15:00', activity: 'Presentation slides', type: 'work', duration: 90 },
    { time: '16:30', activity: 'Running – 5K training', type: 'health', duration: 45 },
    { time: '17:15', activity: 'Shower & Personal time', type: 'personal', duration: 45 },
    { time: '18:00', activity: 'Read – Psychology of Money', type: 'learning', duration: 30 },
    { time: '18:30', activity: 'Dinner', type: 'routine', duration: 60 },
    { time: '19:30', activity: 'Side business – Marketing plan', type: 'work', duration: 90 },
    { time: '21:00', activity: 'Journal & Wind down', type: 'routine', duration: 60 },
    { time: '22:00', activity: 'Sleep', type: 'sleep', duration: 540 },
  ],
};

export const demoPatterns = {
  insights: [
    { type: 'productivity', message: 'You are most productive between 9 AM and 12 PM. Your focus score is 40% higher during this window.', confidence: 0.92 },
    { type: 'health', message: 'You sleep less when you skip evening exercise. On workout days, you average 7.5 hours vs 6.2 hours.', confidence: 0.85 },
    { type: 'finance', message: 'Your weekend spending is 65% higher than weekdays, mostly on dining and entertainment.', confidence: 0.88 },
    { type: 'habits', message: 'You maintain meditation streaks better when you do it before checking your phone.', confidence: 0.78 },
    { type: 'learning', message: 'Your study sessions are most effective between 45-60 minutes. Longer sessions show diminishing returns.', confidence: 0.81 },
    { type: 'health', message: 'You sleep less when you use your phone after midnight. Screen time correlates with -1.2 hours of sleep.', confidence: 0.86 },
    { type: 'productivity', message: 'Monday is your most productive day, with 30% more tasks completed than the weekly average.', confidence: 0.79 },
    { type: 'habits', message: 'Your reading habit sticks best when paired with your morning coffee routine.', confidence: 0.74 },
  ],
};

export const demoLifeScore = {
  overall: 72,
  categories: {
    health: 74,
    finance: 82,
    productivity: 68,
    goals: 65,
    habits: 71,
    learning: 70,
  },
};
