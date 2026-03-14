import { useState, useEffect } from 'react';
import {
  Heart, DollarSign, ListTodo, Target, BookOpen, Trophy,
  TrendingUp, TrendingDown, ArrowRight, Sparkles, Activity,
  Flame, Zap, Clock
} from 'lucide-react';
import { ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, Radar, AreaChart, Area, XAxis, YAxis, Tooltip } from 'recharts';
import { useApp } from '../store/AppContext';
import { demoLifeScore, demoHealthData, demoProductivityData, demoDailySummary, demoHabits } from '../services/demoData';

export default function DashboardPage() {
  const { state, dispatch } = useApp();
  const [summary, setSummary] = useState(null);

  useEffect(() => {
    setSummary(demoDailySummary());
  }, []);

  const lifeScore = demoLifeScore;
  const radarData = Object.entries(lifeScore.categories).map(([key, value]) => ({
    subject: key.charAt(0).toUpperCase() + key.slice(1),
    score: value,
    fullMark: 100,
  }));

  const sleepData = demoHealthData.slice(-7).map((d, i) => ({
    day: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'][i],
    hours: Math.round(d.sleep.hours * 10) / 10,
  }));

  const prodData = demoProductivityData.map(d => ({
    day: d.day,
    score: d.productivityScore,
    focus: Math.round(d.focusMinutes / 60 * 10) / 10,
  }));

  return (
    <div className="space-y-6 animate-fade-in">
      {/* AI Summary Banner */}
      {summary && (
        <div className="glass-card p-6 glow-border">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-accent to-neon-purple flex items-center justify-center flex-shrink-0 animate-float">
              <Sparkles className="w-6 h-6 text-white" />
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="text-xl font-bold text-white mb-1">{summary.greeting}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{summary.sleepAnalysis}</p>
              <p className="text-accent-light text-sm mt-2 font-medium">{summary.productivityTip}</p>
              <div className="flex items-center gap-2 mt-3">
                <span className={`badge ${summary.energyLevel === 'high' ? 'badge-green' : summary.energyLevel === 'moderate' ? 'badge-yellow' : 'badge-orange'}`}>
                  <Zap className="w-3 h-3 inline mr-1" />Energy: {summary.energyLevel}
                </span>
                <span className="badge badge-blue">
                  <Activity className="w-3 h-3 inline mr-1" />Focus: {summary.recommendedFocus}
                </span>
              </div>
            </div>
            <button
              className="btn-primary text-sm hidden sm:flex items-center gap-2"
              onClick={() => dispatch({ type: 'SET_PAGE', payload: 'assistant' })}
            >
              View Full Summary <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Quick Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <QuickStat icon={Trophy} label="Life Score" value={lifeScore.overall} suffix="/100" color="text-neon-purple" bgColor="bg-neon-purple/10" trend="+3" />
        <QuickStat icon={Heart} label="Health" value={lifeScore.categories.health} suffix="/100" color="text-neon-green" bgColor="bg-neon-green/10" trend="+2" />
        <QuickStat icon={DollarSign} label="Finance" value={lifeScore.categories.finance} suffix="/100" color="text-neon-blue" bgColor="bg-neon-blue/10" trend="+5" />
        <QuickStat icon={ListTodo} label="Productivity" value={lifeScore.categories.productivity} suffix="/100" color="text-neon-orange" bgColor="bg-neon-orange/10" trend="-1" />
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Life Score Radar */}
        <div className="glass-card p-6">
          <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
            <Trophy className="w-5 h-5 text-neon-purple" />
            Life Score Overview
          </h3>
          <ResponsiveContainer width="100%" height={250}>
            <RadarChart data={radarData}>
              <PolarGrid stroke="#2d2d44" />
              <PolarAngleAxis dataKey="subject" tick={{ fill: '#9ca3af', fontSize: 12 }} />
              <Radar
                name="Score"
                dataKey="score"
                stroke="#6366f1"
                fill="#6366f1"
                fillOpacity={0.2}
                strokeWidth={2}
              />
            </RadarChart>
          </ResponsiveContainer>
        </div>

        {/* Sleep Trend */}
        <div className="glass-card p-6">
          <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
            <Clock className="w-5 h-5 text-neon-blue" />
            Sleep This Week
          </h3>
          <ResponsiveContainer width="100%" height={250}>
            <AreaChart data={sleepData}>
              <defs>
                <linearGradient id="sleepGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#00d4ff" stopOpacity={0.3} />
                  <stop offset="100%" stopColor="#00d4ff" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="day" tick={{ fill: '#9ca3af', fontSize: 12 }} axisLine={false} />
              <YAxis domain={[4, 10]} tick={{ fill: '#9ca3af', fontSize: 12 }} axisLine={false} />
              <Tooltip
                contentStyle={{ background: '#1a1a2e', border: '1px solid #2d2d44', borderRadius: '12px' }}
                labelStyle={{ color: '#fff' }}
              />
              <Area type="monotone" dataKey="hours" stroke="#00d4ff" fill="url(#sleepGrad)" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Productivity Trend */}
        <div className="glass-card p-6">
          <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
            <Activity className="w-5 h-5 text-neon-green" />
            Productivity This Week
          </h3>
          <ResponsiveContainer width="100%" height={250}>
            <AreaChart data={prodData}>
              <defs>
                <linearGradient id="prodGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#22c55e" stopOpacity={0.3} />
                  <stop offset="100%" stopColor="#22c55e" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="day" tick={{ fill: '#9ca3af', fontSize: 12 }} axisLine={false} />
              <YAxis domain={[0, 100]} tick={{ fill: '#9ca3af', fontSize: 12 }} axisLine={false} />
              <Tooltip
                contentStyle={{ background: '#1a1a2e', border: '1px solid #2d2d44', borderRadius: '12px' }}
                labelStyle={{ color: '#fff' }}
              />
              <Area type="monotone" dataKey="score" stroke="#22c55e" fill="url(#prodGrad)" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Bottom Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Today's Priorities */}
        {summary && (
          <div className="glass-card p-6">
            <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
              <Zap className="w-5 h-5 text-neon-orange" />
              Today's Priorities
            </h3>
            <div className="space-y-3">
              {summary.priorities.map((p, i) => (
                <div key={i} className="flex items-center gap-3 p-3 bg-dark-700/50 rounded-xl">
                  <span className="w-7 h-7 rounded-lg bg-accent/15 text-accent-light flex items-center justify-center text-sm font-bold">{i + 1}</span>
                  <span className="text-sm text-gray-300">{p}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Habit Streaks */}
        <div className="glass-card p-6">
          <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
            <Flame className="w-5 h-5 text-neon-orange" />
            Habit Streaks
          </h3>
          <div className="space-y-3">
            {demoHabits.slice(0, 5).map(habit => (
              <div key={habit._id} className="flex items-center justify-between p-3 bg-dark-700/50 rounded-xl">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: habit.color }} />
                  <span className="text-sm text-gray-300">{habit.name}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Flame className="w-4 h-4 text-neon-orange" />
                  <span className="text-sm font-bold text-white">{habit.streak}</span>
                  <span className="text-xs text-gray-500">days</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function QuickStat({ icon: Icon, label, value, suffix, color, bgColor, trend }) {
  const isPositive = trend && !trend.startsWith('-');
  return (
    <div className="stat-card glass-card-hover">
      <div className="flex items-center justify-between">
        <div className={`w-10 h-10 rounded-xl ${bgColor} flex items-center justify-center`}>
          <Icon className={`w-5 h-5 ${color}`} />
        </div>
        {trend && (
          <span className={`flex items-center gap-1 text-xs font-medium ${isPositive ? 'text-neon-green' : 'text-red-400'}`}>
            {isPositive ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
            {trend}
          </span>
        )}
      </div>
      <div>
        <p className="text-2xl font-bold text-white">{value}<span className="text-sm text-gray-500 font-normal">{suffix}</span></p>
        <p className="text-sm text-gray-500">{label}</p>
      </div>
    </div>
  );
}
