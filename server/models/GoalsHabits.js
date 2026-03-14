import mongoose from 'mongoose';

const goalSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  title: { type: String, required: true },
  category: { type: String, enum: ['fitness', 'learning', 'business', 'personal', 'financial', 'health'], required: true },
  description: String,
  targetValue: Number,
  currentValue: { type: Number, default: 0 },
  unit: String,
  deadline: Date,
  milestones: [{
    title: String,
    completed: { type: Boolean, default: false },
    completedAt: Date,
  }],
  status: { type: String, enum: ['active', 'completed', 'paused', 'abandoned'], default: 'active' },
}, { timestamps: true });

const habitSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  name: { type: String, required: true },
  category: { type: String, enum: ['health', 'learning', 'productivity', 'mindfulness', 'fitness', 'other'] },
  frequency: { type: String, enum: ['daily', 'weekly', 'custom'], default: 'daily' },
  targetPerDay: { type: Number, default: 1 },
  unit: String,
  streak: { type: Number, default: 0 },
  bestStreak: { type: Number, default: 0 },
  completions: [{
    date: Date,
    value: { type: Number, default: 1 },
  }],
  active: { type: Boolean, default: true },
  color: String,
  icon: String,
}, { timestamps: true });

export const Goal = mongoose.model('Goal', goalSchema);
export const Habit = mongoose.model('Habit', habitSchema);
