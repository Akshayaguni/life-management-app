import { useState } from 'react';
import {
  DollarSign, TrendingUp, TrendingDown, PiggyBank,
  CreditCard, Target, ArrowUpRight, ArrowDownRight
} from 'lucide-react';
import {
  ResponsiveContainer, PieChart, Pie, Cell, Tooltip,
  BarChart, Bar, XAxis, YAxis, AreaChart, Area
} from 'recharts';
import { demoFinanceSummary, demoTransactions } from '../services/demoData';

const COLORS = ['#6366f1', '#22c55e', '#00d4ff', '#a855f7', '#f97316', '#ec4899', '#eab308', '#14b8a6', '#ef4444', '#64748b'];

export default function FinancePage() {
  const summary = demoFinanceSummary;
  const transactions = demoTransactions;

  const categoryData = Object.entries(summary.categoryBreakdown)
    .map(([name, value]) => ({ name, value }))
    .sort((a, b) => b.value - a.value);

  const monthlyTrend = Array.from({ length: 6 }, (_, i) => ({
    month: ['Oct', 'Nov', 'Dec', 'Jan', 'Feb', 'Mar'][i],
    income: 7500 + Math.floor(Math.random() * 2000),
    expenses: 4000 + Math.floor(Math.random() * 2500),
  }));

  const financialGoals = [
    { name: 'Emergency Fund', target: 10000, current: 6800, color: '#22c55e' },
    { name: 'Vacation Fund', target: 3000, current: 1200, color: '#00d4ff' },
    { name: 'New Laptop', target: 2000, current: 1500, color: '#a855f7' },
    { name: 'Investment Portfolio', target: 50000, current: 12000, color: '#6366f1' },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Summary Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <FinStat
          icon={DollarSign}
          label="Income"
          value={`$${summary.income.toLocaleString()}`}
          color="text-neon-green" bg="bg-neon-green/10"
          sub={summary.month}
        />
        <FinStat
          icon={CreditCard}
          label="Expenses"
          value={`$${summary.expenses.toLocaleString()}`}
          color="text-neon-orange" bg="bg-neon-orange/10"
          sub={summary.month}
        />
        <FinStat
          icon={PiggyBank}
          label="Savings"
          value={`$${summary.savings.toLocaleString()}`}
          color="text-neon-blue" bg="bg-neon-blue/10"
          sub={`${summary.savingsRate}% rate`}
        />
        <FinStat
          icon={TrendingUp}
          label="Savings Rate"
          value={`${summary.savingsRate}%`}
          color="text-neon-purple" bg="bg-neon-purple/10"
          sub={summary.savingsRate >= 20 ? 'Excellent!' : 'Aim for 20%+'}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Spending by Category */}
        <div className="glass-card p-6">
          <h3 className="text-lg font-semibold text-white mb-4">Spending by Category</h3>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie data={categoryData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80} innerRadius={50}>
                {categoryData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
              </Pie>
              <Tooltip
                contentStyle={{ background: '#1a1a2e', border: '1px solid #2d2d44', borderRadius: '12px' }}
                formatter={(value) => [`$${value}`, '']}
              />
            </PieChart>
          </ResponsiveContainer>
          <div className="grid grid-cols-2 gap-1 mt-3">
            {categoryData.slice(0, 6).map((c, i) => (
              <span key={c.name} className="flex items-center gap-1.5 text-xs text-gray-400">
                <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: COLORS[i] }} />
                {c.name}: ${c.value}
              </span>
            ))}
          </div>
        </div>

        {/* Income vs Expenses Trend */}
        <div className="glass-card p-6 lg:col-span-2">
          <h3 className="text-lg font-semibold text-white mb-4">Income vs Expenses (6 months)</h3>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={monthlyTrend} barGap={8}>
              <XAxis dataKey="month" tick={{ fill: '#9ca3af', fontSize: 12 }} axisLine={false} />
              <YAxis tick={{ fill: '#9ca3af', fontSize: 12 }} axisLine={false} />
              <Tooltip
                contentStyle={{ background: '#1a1a2e', border: '1px solid #2d2d44', borderRadius: '12px' }}
                formatter={(value) => [`$${value.toLocaleString()}`, '']}
              />
              <Bar dataKey="income" fill="#22c55e" radius={[6, 6, 0, 0]} name="Income" />
              <Bar dataKey="expenses" fill="#f97316" radius={[6, 6, 0, 0]} name="Expenses" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Transactions */}
        <div className="glass-card p-6">
          <h3 className="text-lg font-semibold text-white mb-4">Recent Transactions</h3>
          <div className="space-y-2 max-h-80 overflow-y-auto">
            {transactions.map(tx => (
              <div key={tx._id} className="flex items-center justify-between p-3 bg-dark-700/30 rounded-xl hover:bg-dark-700/50 transition-colors">
                <div className="flex items-center gap-3">
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                    tx.type === 'income' ? 'bg-neon-green/10' : 'bg-neon-orange/10'
                  }`}>
                    {tx.type === 'income'
                      ? <ArrowUpRight className="w-4 h-4 text-neon-green" />
                      : <ArrowDownRight className="w-4 h-4 text-neon-orange" />
                    }
                  </div>
                  <div>
                    <p className="text-sm text-white">{tx.description}</p>
                    <p className="text-xs text-gray-500">{tx.category} · {new Date(tx.date).toLocaleDateString()}</p>
                  </div>
                </div>
                <span className={`text-sm font-semibold ${tx.type === 'income' ? 'text-neon-green' : 'text-gray-300'}`}>
                  {tx.type === 'income' ? '+' : '-'}${tx.amount}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Financial Goals */}
        <div className="glass-card p-6">
          <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
            <Target className="w-5 h-5 text-accent-light" /> Financial Goals
          </h3>
          <div className="space-y-4">
            {financialGoals.map(goal => {
              const pct = Math.round((goal.current / goal.target) * 100);
              return (
                <div key={goal.name} className="p-4 bg-dark-700/30 rounded-xl">
                  <div className="flex justify-between mb-2">
                    <span className="text-sm text-gray-300">{goal.name}</span>
                    <span className="text-sm font-semibold text-white">{pct}%</span>
                  </div>
                  <div className="progress-bar">
                    <div
                      className="progress-bar-fill"
                      style={{ width: `${pct}%`, backgroundColor: goal.color }}
                    />
                  </div>
                  <div className="flex justify-between mt-2">
                    <span className="text-xs text-gray-500">${goal.current.toLocaleString()}</span>
                    <span className="text-xs text-gray-500">${goal.target.toLocaleString()}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* AI Finance Insight */}
      <div className="glass-card p-6 border border-accent/10">
        <div className="flex items-start gap-4">
          <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center flex-shrink-0">
            <TrendingUp className="w-5 h-5 text-accent-light" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-white mb-2">AI Finance Insights</h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              Your savings rate of <span className="text-neon-green font-medium">{summary.savingsRate}%</span> is 
              {summary.savingsRate >= 20 ? ' above the recommended 20%. Excellent financial discipline!' : ' below the 20% target. Consider reducing spending in your top categories.'}
              {' '}Your highest spending category is <span className="text-neon-orange font-medium">{categoryData[0]?.name}</span> at ${categoryData[0]?.value}. 
              {categoryData[0]?.name === 'Housing' 
                ? ' Housing costs look reasonable for your income level.'
                : ` Consider if there are ways to optimize your ${categoryData[0]?.name.toLowerCase()} spending.`
              }
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function FinStat({ icon: Icon, label, value, color, bg, sub }) {
  return (
    <div className="stat-card glass-card-hover">
      <div className={`w-10 h-10 rounded-xl ${bg} flex items-center justify-center`}>
        <Icon className={`w-5 h-5 ${color}`} />
      </div>
      <p className="text-2xl font-bold text-white">{value}</p>
      <p className="text-sm text-gray-500">{label}</p>
      {sub && <p className="text-xs text-gray-600">{sub}</p>}
    </div>
  );
}
