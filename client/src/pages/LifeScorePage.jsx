import {
  Trophy, Heart, DollarSign, ListTodo, Target,
  BookOpen, Flame, TrendingUp, TrendingDown, Minus
} from 'lucide-react';
import {
  ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, Radar,
  BarChart, Bar, XAxis, YAxis, Tooltip, Cell
} from 'recharts';
import { demoLifeScore } from '../services/demoData';

const categoryConfig = {
  health: { icon: Heart, color: '#22c55e', label: 'Health & Wellness', description: 'Sleep, exercise, stress, nutrition' },
  finance: { icon: DollarSign, color: '#00d4ff', label: 'Financial Health', description: 'Savings, spending, financial goals' },
  productivity: { icon: ListTodo, color: '#f97316', label: 'Productivity', description: 'Task completion, focus time, efficiency' },
  goals: { icon: Target, color: '#a855f7', label: 'Goals Progress', description: 'Goal completion rate, milestone tracking' },
  habits: { icon: Flame, color: '#ec4899', label: 'Habits Consistency', description: 'Habit streaks, daily completion rate' },
  learning: { icon: BookOpen, color: '#6366f1', label: 'Learning & Growth', description: 'Study time, courses completed' },
};

export default function LifeScorePage() {
  const lifeScore = demoLifeScore;

  const radarData = Object.entries(lifeScore.categories).map(([key, value]) => ({
    subject: key.charAt(0).toUpperCase() + key.slice(1),
    score: value,
    fullMark: 100,
  }));

  const barData = Object.entries(lifeScore.categories).map(([key, value]) => ({
    name: key.charAt(0).toUpperCase() + key.slice(1),
    score: value,
    color: categoryConfig[key]?.color || '#6366f1',
  }));

  const getScoreGrade = (score) => {
    if (score >= 90) return { grade: 'A+', color: 'text-neon-green', msg: 'Outstanding!' };
    if (score >= 80) return { grade: 'A', color: 'text-neon-green', msg: 'Excellent!' };
    if (score >= 70) return { grade: 'B', color: 'text-neon-blue', msg: 'Good' };
    if (score >= 60) return { grade: 'C', color: 'text-neon-yellow', msg: 'Needs Work' };
    if (score >= 50) return { grade: 'D', color: 'text-neon-orange', msg: 'Below Avg' };
    return { grade: 'F', color: 'text-red-400', msg: 'Critical' };
  };

  const overallGrade = getScoreGrade(lifeScore.overall);

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Overall Score */}
      <div className="glass-card p-8 glow-border text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-accent/5 to-neon-purple/5" />
        <div className="relative">
          <div className="w-32 h-32 mx-auto rounded-full border-4 border-accent/30 flex items-center justify-center mb-4 relative">
            <div className="absolute inset-0 rounded-full animate-glow" />
            <div className="text-center">
              <p className="text-4xl font-extrabold gradient-text">{lifeScore.overall}</p>
              <p className="text-xs text-gray-500">out of 100</p>
            </div>
          </div>
          <h2 className="text-2xl font-bold text-white mb-1">Your Life Score</h2>
          <p className={`text-lg font-semibold ${overallGrade.color}`}>
            Grade: {overallGrade.grade} — {overallGrade.msg}
          </p>
          <p className="text-sm text-gray-500 mt-2 max-w-md mx-auto">
            This score is calculated from your health, finance, productivity, goals, habits, and learning data.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Radar Chart */}
        <div className="glass-card p-6">
          <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
            <Trophy className="w-5 h-5 text-neon-purple" /> Life Balance
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <RadarChart data={radarData}>
              <PolarGrid stroke="#2d2d44" />
              <PolarAngleAxis dataKey="subject" tick={{ fill: '#9ca3af', fontSize: 12 }} />
              <Radar
                dataKey="score"
                stroke="#6366f1"
                fill="#6366f1"
                fillOpacity={0.15}
                strokeWidth={2}
              />
              <Radar
                dataKey="fullMark"
                stroke="#2d2d44"
                fill="none"
                strokeWidth={1}
                strokeDasharray="3 3"
              />
            </RadarChart>
          </ResponsiveContainer>
        </div>

        {/* Bar Chart */}
        <div className="glass-card p-6">
          <h3 className="text-lg font-semibold text-white mb-4">Category Scores</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={barData} layout="vertical">
              <XAxis type="number" domain={[0, 100]} tick={{ fill: '#9ca3af', fontSize: 12 }} axisLine={false} />
              <YAxis type="category" dataKey="name" tick={{ fill: '#9ca3af', fontSize: 12 }} axisLine={false} width={100} />
              <Tooltip contentStyle={{ background: '#1a1a2e', border: '1px solid #2d2d44', borderRadius: '12px' }} />
              <Bar dataKey="score" radius={[0, 6, 6, 0]}>
                {barData.map((entry, i) => <Cell key={i} fill={entry.color} />)}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Category Detail Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {Object.entries(lifeScore.categories).map(([key, value]) => {
          const config = categoryConfig[key];
          const grade = getScoreGrade(value);
          const Icon = config?.icon || Trophy;
          const prevScore = value - (Math.floor(Math.random() * 10) - 3);
          const trend = value - prevScore;

          return (
            <div key={key} className="glass-card p-5 hover:border-dark-500 transition-all">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ backgroundColor: `${config?.color}15` }}>
                    <Icon className="w-5 h-5" style={{ color: config?.color }} />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-white">{config?.label}</h4>
                    <p className="text-xs text-gray-500">{config?.description}</p>
                  </div>
                </div>
              </div>
              <div className="flex items-end justify-between">
                <div>
                  <p className="text-3xl font-bold text-white">{value}</p>
                  <p className={`text-sm font-medium ${grade.color}`}>{grade.grade}</p>
                </div>
                <div className={`flex items-center gap-1 px-2 py-1 rounded-lg text-xs font-medium ${
                  trend > 0 ? 'bg-neon-green/10 text-neon-green' : trend < 0 ? 'bg-red-500/10 text-red-400' : 'bg-gray-500/10 text-gray-400'
                }`}>
                  {trend > 0 ? <TrendingUp className="w-3 h-3" /> : trend < 0 ? <TrendingDown className="w-3 h-3" /> : <Minus className="w-3 h-3" />}
                  {trend > 0 ? '+' : ''}{trend}
                </div>
              </div>
              <div className="progress-bar mt-3">
                <div className="progress-bar-fill" style={{ width: `${value}%`, backgroundColor: config?.color }} />
              </div>
            </div>
          );
        })}
      </div>

      {/* Improvement Suggestions */}
      <div className="glass-card p-6 border border-accent/10">
        <h3 className="text-lg font-semibold text-white mb-4">AI Improvement Suggestions</h3>
        <div className="space-y-3">
          {Object.entries(lifeScore.categories)
            .sort(([, a], [, b]) => a - b)
            .slice(0, 3)
            .map(([key, value]) => {
              const config = categoryConfig[key];
              const suggestions = {
                health: 'Increase sleep by 30 min and add 2 more workouts per week.',
                finance: 'Reduce discretionary spending by 10% and increase savings rate.',
                productivity: 'Block 2 hours of uninterrupted deep work each morning.',
                goals: 'Break your goals into smaller weekly milestones for better tracking.',
                habits: 'Focus on consistency over perfection. Start with just 2-minute habits.',
                learning: 'Schedule 30 min of daily learning and track your progress.',
              };
              return (
                <div key={key} className="flex items-start gap-3 p-3 bg-dark-700/30 rounded-xl">
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0" style={{ backgroundColor: `${config?.color}15` }}>
                    <span className="text-sm font-bold" style={{ color: config?.color }}>{value}</span>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-white capitalize">{key}</p>
                    <p className="text-xs text-gray-400">{suggestions[key]}</p>
                  </div>
                </div>
              );
            })}
        </div>
      </div>
    </div>
  );
}
