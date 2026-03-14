import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

const userSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  password: { type: String, required: true, minlength: 8 },
  avatar: String,
  preferences: {
    wakeUpTime: { type: String, default: '07:00' },
    sleepTime: { type: String, default: '23:00' },
    workStartTime: { type: String, default: '09:00' },
    workEndTime: { type: String, default: '17:00' },
    timezone: { type: String, default: 'UTC' },
  },
  integrations: {
    googleFit: { connected: { type: Boolean, default: false } },
    appleHealth: { connected: { type: Boolean, default: false } },
    fitbit: { connected: { type: Boolean, default: false } },
    googleCalendar: { connected: { type: Boolean, default: false } },
    notion: { connected: { type: Boolean, default: false } },
    trello: { connected: { type: Boolean, default: false } },
  },
}, { timestamps: true });

userSchema.pre('save', async function(next) {
  if (!this.isModified('password')) return next();
  this.password = await bcrypt.hash(this.password, 12);
  next();
});

userSchema.methods.comparePassword = function(candidatePassword) {
  return bcrypt.compare(candidatePassword, this.password);
};

userSchema.methods.toJSON = function() {
  const obj = this.toObject();
  delete obj.password;
  return obj;
};

export default mongoose.model('User', userSchema);
