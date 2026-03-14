import { useState } from 'react';
import {
  Heart, Moon, Footprints, Flame, Brain, Droplets,
  Smile, TrendingUp, Plus
} from 'lucide-react';
import {
  ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip,
  BarChart, Bar, PieChart, Pie, Cell
} from 'recharts';
import { demoHealthData } from '../services/demoData';

const COLORS = ['#6366f1', '#22c55e', '#00d4ff', '#a855f7', '#f97316'];

export default function HealthPage() {
  const [timeRange, setTimeRange] = useState(7);
  const data = demoHealthData.slice(-timeRange);

  const sleepData = data.map((d, i) => ({
    day: new Date(d.date).toLocaleDateString('en-US', { weekday: 'short' }),
    hours: Math.round(d.sleep.hours * 10) / 10,
  }));

  const stepsData = data.map((d) => ({
    day: new Date(d.date).toLocaleDateString('en-US', { weekday: 'short' }),
    steps: d.steps,
  }));

  const avgSleep = data.reduce((s, d) => s + d.sleep.hours, 0) / data.length;
  const avgSteps = data.reduce((s, d) => s + d.steps, 0) / data.length;
  const avgStress = data.reduce((s, d) => s + d.stress, 0) / data.length;
  const avgWater = data.reduce((s, d) => s + d.water, 0) / data.length;
  const workoutCount = data.filter(d => d.workout).length;

  const moodDist = {};
  data.forEach(d => { if (d.mood) moodDist[d.mood] = (moodDist[d.mood] || 0) + 1; });
  const moodData = Object.entries(moodDist).map(([name, value]) => ({ name, value }));

  const latest = data[data.length - 1];

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Time Range */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          {[7, 14, 30].map(d => (
            <button
              key={d}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                timeRange === d ? 'bg-accent text-white' : 'bg-dark-700 text-gray-400 hover:text-white'
              }`}
              onClick={() => setTimeRange(d)}
            >
              {d} Days
            </button>
          ))}
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
        <StatCard icon={Moon} label="Avg Sleep" value={`${avgSleep.toFixed(1)}h`} color="text-neon-blue" bg="bg-neon-blue/10" sub={avgSleep >= 7 ? 'On track' : 'Below target'} />
        <StatCard icon={Footprints} label="Avg Steps" value={Math.round(avgSteps).toLocaleString()} color="text-neon-green" bg="bg-neon-green/10" sub={avgSteps >= 10000 ? 'Great!' : `${Math.round(10000 - avgSteps)} to goal`} />
        <StatCard icon={Flame} label="Workouts" value={workoutCount} color="text-neon-orange" bg="bg-neon-orange/10" sub={`in ${timeRange} days`} />
        <StatCard icon={Brain} label="Avg Stress" value={`${avgStress.toFixed(1)}/10`} color="text-neon-pink" bg="bg-neon-pink/10" sub={avgStress <= 4 ? 'Low' : avgStress <= 6 ? 'Moderate' : 'High'} />
        <StatCard icon={Droplets} label="Avg Water" value={`${avgWater.toFixed(1)}`} color="text-neon-blue" bg="bg-neon-blue/10" sub="glasses/day" />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Sleep Chart */}
        <div className="glass-card p-6">
          <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
            <Moon className="w-5 h-5 text-neon-blue" /> Sleep Hours
          </h3>
          <ResponsiveContainer width="100%" height={250}>
            <AreaChart data={sleepData}>
              <defs>
                <linearGradient id="sleepG" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#00d4ff" stopOpacity={0.3} />
                  <stop offset="100%" stopColor="#00d4ff" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="day" tick={{ fill: '#9ca3af', fontSize: 12 }} axisLine={false} />
              <YAxis domain={[4, 10]} tick={{ fill: '#9ca3af', fontSize: 12 }} axisLine={false} />
              <Tooltip contentStyle={{ background: '#1a1a2e', border: '1px solid #2d2d44', borderRadius: '12px' }} />
              <Area type="monotone" dataKey="hours" stroke="#00d4ff" fill="url(#sleepG)" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Steps Chart */}
        <div className="glass-card p-6">
          <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
            <Footprints className="w-5 h-5 text-neon-green" /> Daily Steps
          </h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={stepsData}>
              <XAxis dataKey="day" tick={{ fill: '#9ca3af', fontSize: 12 }} axisLine={false} />
              <YAxis tick={{ fill: '#9ca3af', fontSize: 12 }} axisLine={false} />
              <Tooltip contentStyle={{ background: '#1a1a2e', border: '1px solid #2d2d44', borderRadius: '12px' }} />
              <Bar dataKey="steps" fill="#22c55e" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Mood Distribution */}
        <div className="glass-card p-6">
          <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
            <Smile className="w-5 h-5 text-neon-yellow" /> Mood Distribution
          </h3>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie data={moodData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={70} innerRadius={45}>
                {moodData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
              </Pie>
              <Tooltip contentStyle={{ background: '#1a1a2e', border: '1px solid #2d2d44', borderRadius: '12px' }} />
            </PieChart>
          </ResponsiveContainer>
          <div className="flex flex-wrap gap-2 justify-center mt-2">
            {moodData.map((m, i) => (
              <span key={m.name} className="flex items-center gap-1.5 text-xs text-gray-400">
                <span className="w-2 h-2 rounded-full" style={{ background: COLORS[i % COLORS.length] }} />
                {m.name}
              </span>
            ))}
          </div>
        </div>

        {/* Today's Summary */}
        {latest && (
          <div className="glass-card p-6 lg:col-span-2">
            <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
              <Heart className="w-5 h-5 text-neon-pink" /> Latest Health Log
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              <MiniStat label="Sleep" value={`${latest.sleep.hours.toFixed(1)}h`} sub={latest.sleep.quality} />
              <MiniStat label="Steps" value={latest.steps.toLocaleString()} sub={latest.steps >= 10000 ? 'Goal met!' : 'Keep going'} />
              <MiniStat label="Calories" value={`${latest.calories.burned}`} sub="burned" />
              <MiniStat label="Stress" value={`${latest.stress}/10`} sub={latest.stress <= 4 ? 'Low' : 'Moderate'} />
              <MiniStat label="Water" value={`${latest.water} glasses`} sub={latest.water >= 8 ? 'Hydrated!' : 'Drink more'} />
              <MiniStat label="Mood" value={latest.mood} sub="today" />
            </div>

            {latest.workout && (
              <div className="mt-4 p-4 bg-dark-700/50 rounded-xl flex items-center gap-3">
                <Flame className="w-5 h-5 text-neon-orange" />
                <div>
                  <p className="text-sm font-medium text-white">{latest.workout.type} Workout</p>
                  <p className="text-xs text-gray-500">{latest.workout.duration} min · {latest.workout.intensity} intensity</p>
                </div>
              </div>
            )}

            {/* Integration placeholders */}
            <div className="mt-4 pt-4 border-t border-dark-600/50">
              <p className="text-xs text-gray-500 mb-2">Integrations</p>
              <div className="flex gap-2">
                {['Google Fit', 'Apple Health', 'Fitbit'].map(name => (
                  <span key={name} className="px-3 py-1.5 bg-dark-700 rounded-lg text-xs text-gray-500 border border-dark-600 border-dashed">
                    {name}
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* AI Health Insight */}
      <div className="glass-card p-6 border border-accent/10">
        <div className="flex items-start gap-4">
          <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center flex-shrink-0">
            <TrendingUp className="w-5 h-5 text-accent-light" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-white mb-2">AI Health Analysis</h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              Your average sleep of <span className="text-neon-blue font-medium">{avgSleep.toFixed(1)} hours</span> is 
              {avgSleep >= 7 ? ' within the optimal range. Great job!' : ' below the recommended 7-9 hours. Try going to bed 30 minutes earlier.'} 
              {' '}Your stress levels are {avgStress <= 4 ? 'well managed' : 'slightly elevated — consider adding mindfulness breaks'}. 
              {workoutCount >= Math.round(timeRange * 0.4) 
                ? ` You've been consistent with ${workoutCount} workouts — excellent commitment!`
                : ` Try to increase your workout frequency. Aim for at least ${Math.round(timeRange * 0.4)} sessions per ${timeRange} days.`
              }
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function StatCard({ icon: Icon, label, value, color, bg, sub }) {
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

function MiniStat({ label, value, sub }) {
  return (
    <div className="p-3 bg-dark-700/30 rounded-xl">
      <p className="text-xs text-gray-500">{label}</p>
      <p className="text-lg font-bold text-white capitalize">{value}</p>
      <p className="text-xs text-gray-600">{sub}</p>
    </div>
  );
}
