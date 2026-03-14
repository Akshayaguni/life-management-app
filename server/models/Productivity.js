import mongoose from 'mongoose';

const taskSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  title: { type: String, required: true },
  description: String,
  status: { type: String, enum: ['todo', 'in-progress', 'done'], default: 'todo' },
  priority: { type: String, enum: ['low', 'medium', 'high', 'urgent'], default: 'medium' },
  dueDate: Date,
  project: String,
  tags: [String],
  estimatedMinutes: Number,
  actualMinutes: Number,
  completedAt: Date,
}, { timestamps: true });

taskSchema.index({ userId: 1, status: 1 });

const productivityLogSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  date: { type: Date, required: true },
  focusMinutes: { type: Number, default: 0 },
  meetingMinutes: { type: Number, default: 0 },
  tasksCompleted: { type: Number, default: 0 },
  productivityScore: { type: Number, min: 0, max: 100 },
  peakHours: [Number],
  distractions: { type: Number, default: 0 },
}, { timestamps: true });

productivityLogSchema.index({ userId: 1, date: -1 });

export const Task = mongoose.model('Task', taskSchema);
export const ProductivityLog = mongoose.model('ProductivityLog', productivityLogSchema);
