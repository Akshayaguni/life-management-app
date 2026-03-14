import mongoose from 'mongoose';

const transactionSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  date: { type: Date, required: true },
  type: { type: String, enum: ['income', 'expense'], required: true },
  category: { type: String, required: true },
  amount: { type: Number, required: true },
  description: String,
  recurring: { type: Boolean, default: false },
}, { timestamps: true });

transactionSchema.index({ userId: 1, date: -1 });

const financialGoalSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  name: { type: String, required: true },
  targetAmount: { type: Number, required: true },
  currentAmount: { type: Number, default: 0 },
  deadline: Date,
  category: String,
}, { timestamps: true });

export const Transaction = mongoose.model('Transaction', transactionSchema);
export const FinancialGoal = mongoose.model('FinancialGoal', financialGoalSchema);
