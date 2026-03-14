import { useState } from 'react';
import {
  Target, Flame, Trophy, CheckCircle2, Circle, TrendingUp,
  Dumbbell, BookOpen, Briefcase, User, Heart, BarChart3
} from 'lucide-react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip } from 'recharts';
import { demoGoals, demoHabits } from '../services/demoData';

const categoryIcons = {
  fitness: Dumbbell, learning: BookOpen, business: Briefcase,
  personal: User, financial: Target, health: Heart,
};

export default function GoalsHabitsPage() {
  const [tab, setTab] = useState('goals');

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Tab Toggle */}
      <div className="flex items-center gap-2 p-1 bg-dark-800 rounded-xl w-fit">
        <button
          className={`px-6 py-2.5 rounded-xl text-sm font-medium transition-all ${
            tab === 'goals' ? 'bg-accent text-white' : 'text-gray-400 hover:text-white'
          }`}
          onClick={() => setTab('goals')}
        >
          <Target className="w-4 h-4 inline mr-2" />Goals
        </button>
        <button
          className={`px-6 py-2.5 rounded-xl text-sm font-medium transition-all ${
            tab === 'habits' ? 'bg-accent text-white' : 'text-gray-400 hover:text-white'
          }`}
          onClick={() => setTab('habits')}
        >
          <Flame className="w-4 h-4 inline mr-2" />Habits
        </button>
      </div>

      {tab === 'goals' ? <GoalsTab /> : <HabitsTab />}
    </div>
  );
}

function GoalsTab() {
  const goals = demoGoals;

  return (
    <div className="space-y-6">
      {/* Goal Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {goals.map(goal => {
          const pct = goal.targetValue ? Math.round((goal.currentValue / goal.targetValue) * 100) : 0;
          const Icon = categoryIcons[goal.category] || Target;
          const colors = {
            fitness: { text: 'text-neon-green', bg: 'bg-neon-green/10', bar: '#22c55e' },
            financial: { text: 'text-neon-blue', bg: 'bg-neon-blue/10', bar: '#00d4ff' },
            learning: { text: 'text-neon-purple', bg: 'bg-neon-purple/10', bar: '#a855f7' },
            business: { text: 'text-neon-orange', bg: 'bg-neon-orange/10', bar: '#f97316' },
            personal: { text: 'text-neon-pink', bg: 'bg-neon-pink/10', bar: '#ec4899' },
            health: { text: 'text-neon-green', bg: 'bg-neon-green/10', bar: '#22c55e' },
          }[goal.category] || { text: 'text-accent-light', bg: 'bg-accent/10', bar: '#6366f1' };

          return (
            <div key={goal._id} className="glass-card p-5 hover:border-dark-500 transition-all">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-xl ${colors.bg} flex items-center justify-center`}>
                    <Icon className={`w-5 h-5 ${colors.text}`} />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-white">{goal.title}</h4>
                    <p className="text-xs text-gray-500 capitalize">{goal.category}</p>
                  </div>
                </div>
                <span className="text-lg font-bold text-white">{pct}%</span>
              </div>

              {/* Progress Bar */}
              <div className="progress-bar mb-3">
                <div className="progress-bar-fill" style={{ width: `${pct}%`, backgroundColor: colors.bar }} />
              </div>

              <div className="flex items-center justify-between text-xs text-gray-500 mb-3">
                <span>{goal.currentValue} {goal.unit}</span>
                <span>{goal.targetValue} {goal.unit}</span>
              </div>

              {/* Milestones */}
              {goal.milestones?.length > 0 && (
                <div className="space-y-2 pt-3 border-t border-dark-600/50">
                  {goal.milestones.map((m, i) => (
                    <div key={i} className="flex items-center gap-2">
                      {m.completed
                        ? <CheckCircle2 className="w-4 h-4 text-neon-green flex-shrink-0" />
                        : <Circle className="w-4 h-4 text-gray-600 flex-shrink-0" />
                      }
                      <span className={`text-xs ${m.completed ? 'text-gray-500 line-through' : 'text-gray-300'}`}>
                        {m.title}
                      </span>
                    </div>
                  ))}
                </div>
              )}

              {goal.deadline && (
                <p className="text-xs text-gray-600 mt-3">
                  Deadline: {new Date(goal.deadline).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                </p>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

function HabitsTab() {
  const habits = demoHabits;

  const streakData = habits.map(h => ({
    name: h.name.length > 12 ? h.name.slice(0, 12) + '…' : h.name,
    streak: h.streak,
    best: h.bestStreak,
  }));

  return (
    <div className="space-y-6">
      {/* Streak Chart */}
      <div className="glass-card p-6">
        <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
          <BarChart3 className="w-5 h-5 text-neon-orange" /> Habit Streaks
        </h3>
        <ResponsiveContainer width="100%" height={250}>
          <BarChart data={streakData} barGap={4}>
            <XAxis dataKey="name" tick={{ fill: '#9ca3af', fontSize: 11 }} axisLine={false} />
            <YAxis tick={{ fill: '#9ca3af', fontSize: 12 }} axisLine={false} />
            <Tooltip contentStyle={{ background: '#1a1a2e', border: '1px solid #2d2d44', borderRadius: '12px' }} />
            <Bar dataKey="streak" fill="#f97316" radius={[6, 6, 0, 0]} name="Current Streak" />
            <Bar dataKey="best" fill="#6366f1" radius={[6, 6, 0, 0]} name="Best Streak" opacity={0.4} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Habit Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {habits.map(habit => (
          <div key={habit._id} className="glass-card p-5 hover:border-dark-500 transition-all">
            <div className="flex items-center gap-3 mb-4">
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center"
                style={{ backgroundColor: `${habit.color}15` }}
              >
                <Flame className="w-5 h-5" style={{ color: habit.color }} />
              </div>
              <div>
                <h4 className="text-sm font-semibold text-white">{habit.name}</h4>
                <p className="text-xs text-gray-500 capitalize">{habit.category} · {habit.frequency}</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="p-2 bg-dark-700/30 rounded-lg text-center">
                <p className="text-lg font-bold text-white">{habit.streak}</p>
                <p className="text-xs text-gray-500">Current</p>
              </div>
              <div className="p-2 bg-dark-700/30 rounded-lg text-center">
                <p className="text-lg font-bold text-gray-400">{habit.bestStreak}</p>
                <p className="text-xs text-gray-500">Best</p>
              </div>
            </div>

            {/* Last 7 days */}
            <div className="flex gap-1 mt-4 justify-center">
              {Array.from({ length: 7 }, (_, i) => {
                const d = new Date();
                d.setDate(d.getDate() - (6 - i));
                d.setHours(0, 0, 0, 0);
                const completed = habit.completions.some(c => {
                  const cd = new Date(c.date);
                  cd.setHours(0, 0, 0, 0);
                  return cd.getTime() === d.getTime();
                });
                return (
                  <div
                    key={i}
                    className={`w-7 h-7 rounded-md flex items-center justify-center text-xs ${
                      completed ? 'text-white' : 'bg-dark-700 text-gray-600'
                    }`}
                    style={completed ? { backgroundColor: habit.color } : {}}
                    title={d.toLocaleDateString()}
                  >
                    {['S', 'M', 'T', 'W', 'T', 'F', 'S'][d.getDay()]}
                  </div>
                );
              })}
            </div>

            <button className="w-full mt-4 py-2 bg-dark-700 hover:bg-dark-600 rounded-xl text-sm text-gray-300 font-medium transition-colors">
              ✓ Mark Complete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
