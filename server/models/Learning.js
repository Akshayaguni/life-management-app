import mongoose from 'mongoose';

const learningItemSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  title: { type: String, required: true },
  type: { type: String, enum: ['course', 'book', 'article', 'video', 'podcast', 'project'], required: true },
  category: String,
  platform: String,
  progress: { type: Number, default: 0, min: 0, max: 100 },
  totalHours: { type: Number, default: 0 },
  loggedHours: { type: Number, default: 0 },
  status: { type: String, enum: ['not-started', 'in-progress', 'completed', 'dropped'], default: 'not-started' },
  rating: { type: Number, min: 1, max: 5 },
  notes: String,
  startDate: Date,
  completedDate: Date,
  url: String,
}, { timestamps: true });

const studyLogSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  date: { type: Date, required: true },
  learningItemId: { type: mongoose.Schema.Types.ObjectId, ref: 'LearningItem' },
  minutes: { type: Number, required: true },
  topic: String,
  notes: String,
}, { timestamps: true });

studyLogSchema.index({ userId: 1, date: -1 });

export const LearningItem = mongoose.model('LearningItem', learningItemSchema);
export const StudyLog = mongoose.model('StudyLog', studyLogSchema);
