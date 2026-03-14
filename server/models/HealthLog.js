import mongoose from 'mongoose';

const healthLogSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  date: { type: Date, required: true },
  sleep: {
    hours: Number,
    quality: { type: String, enum: ['poor', 'fair', 'good', 'excellent'] },
    bedtime: String,
    wakeTime: String,
  },
  steps: { type: Number, default: 0 },
  calories: {
    consumed: { type: Number, default: 0 },
    burned: { type: Number, default: 0 },
  },
  workout: {
    type: { type: String },
    duration: Number, // minutes
    intensity: { type: String, enum: ['low', 'medium', 'high'] },
  },
  stress: { type: Number, min: 1, max: 10 },
  water: { type: Number, default: 0 }, // glasses
  mood: { type: String, enum: ['terrible', 'bad', 'neutral', 'good', 'great'] },
  notes: String,
}, { timestamps: true });

healthLogSchema.index({ userId: 1, date: -1 });

export default mongoose.model('HealthLog', healthLogSchema);
