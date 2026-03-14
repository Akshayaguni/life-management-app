import { useState } from 'react';
import {
  ListTodo, CheckCircle2, Circle, Clock, AlertTriangle,
  Flag, Folder, BarChart3, Calendar, TrendingUp
} from 'lucide-react';
import {
  ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip,
  AreaChart, Area
} from 'recharts';
import { demoTasks, demoProductivityData } from '../services/demoData';

export default function ProductivityPage() {
  const [filter, setFilter] = useState('all');
  const tasks = demoTasks;
  const prodData = demoProductivityData;

  const filteredTasks = filter === 'all' ? tasks : tasks.filter(t => t.status === filter);

  const statusCounts = {
    todo: tasks.filter(t => t.status === 'todo').length,
    'in-progress': tasks.filter(t => t.status === 'in-progress').length,
    done: tasks.filter(t => t.status === 'done').length,
  };

  const avgProductivity = prodData.reduce((s, d) => s + d.productivityScore, 0) / prodData.length;
  const totalFocusHours = prodData.reduce((s, d) => s + d.focusMinutes, 0) / 60;
  const totalTasksDone = prodData.reduce((s, d) => s + d.tasksCompleted, 0);

  const focusData = prodData.map(d => ({
    day: d.day,
    focus: Math.round(d.focusMinutes / 60 * 10) / 10,
    meetings: Math.round(d.meetingMinutes / 60 * 10) / 10,
  }));

  const taskCompletionData = prodData.map(d => ({
    day: d.day,
    tasks: d.tasksCompleted,
    score: d.productivityScore,
  }));

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <ProdStat icon={BarChart3} label="Avg Productivity" value={`${Math.round(avgProductivity)}`} suffix="/100" color="text-neon-green" bg="bg-neon-green/10" />
        <ProdStat icon={Clock} label="Focus Time" value={`${totalFocusHours.toFixed(1)}`} suffix="hrs" color="text-neon-blue" bg="bg-neon-blue/10" />
        <ProdStat icon={CheckCircle2} label="Tasks Done" value={totalTasksDone} suffix="this week" color="text-neon-purple" bg="bg-neon-purple/10" />
        <ProdStat icon={ListTodo} label="Pending" value={statusCounts.todo + statusCounts['in-progress']} suffix="tasks" color="text-neon-orange" bg="bg-neon-orange/10" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Task List */}
        <div className="glass-card p-6 lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-white flex items-center gap-2">
              <ListTodo className="w-5 h-5 text-accent-light" /> Tasks
            </h3>
            <div className="flex gap-1">
              {[
                { val: 'all', label: 'All' },
                { val: 'todo', label: 'To Do' },
                { val: 'in-progress', label: 'Active' },
                { val: 'done', label: 'Done' },
              ].map(f => (
                <button
                  key={f.val}
                  className={`px-3 py-1 rounded-lg text-xs font-medium transition-all ${
                    filter === f.val ? 'bg-accent text-white' : 'bg-dark-700 text-gray-400 hover:text-white'
                  }`}
                  onClick={() => setFilter(f.val)}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2 max-h-96 overflow-y-auto">
            {filteredTasks.map(task => (
              <div key={task._id} className="flex items-center gap-3 p-3 bg-dark-700/30 rounded-xl hover:bg-dark-700/50 transition-colors group">
                <button className="flex-shrink-0">
                  {task.status === 'done'
                    ? <CheckCircle2 className="w-5 h-5 text-neon-green" />
                    : task.status === 'in-progress'
                    ? <Clock className="w-5 h-5 text-neon-blue" />
                    : <Circle className="w-5 h-5 text-gray-600" />
                  }
                </button>
                <div className="flex-1 min-w-0">
                  <p className={`text-sm font-medium ${task.status === 'done' ? 'text-gray-500 line-through' : 'text-white'}`}>
                    {task.title}
                  </p>
                  <div className="flex items-center gap-2 mt-1">
                    {task.project && (
                      <span className="flex items-center gap-1 text-xs text-gray-500">
                        <Folder className="w-3 h-3" /> {task.project}
                      </span>
                    )}
                    {task.dueDate && (
                      <span className="flex items-center gap-1 text-xs text-gray-500">
                        <Calendar className="w-3 h-3" />
                        {new Date(task.dueDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                      </span>
                    )}
                    {task.estimatedMinutes && (
                      <span className="text-xs text-gray-500">{task.estimatedMinutes}m</span>
                    )}
                  </div>
                </div>
                <PriorityBadge priority={task.priority} />
              </div>
            ))}
          </div>
        </div>

        {/* Task Distribution */}
        <div className="glass-card p-6">
          <h3 className="text-lg font-semibold text-white mb-4">Task Status</h3>
          <div className="space-y-4">
            <StatusBar label="To Do" count={statusCounts.todo} total={tasks.length} color="bg-gray-500" />
            <StatusBar label="In Progress" count={statusCounts['in-progress']} total={tasks.length} color="bg-neon-blue" />
            <StatusBar label="Done" count={statusCounts.done} total={tasks.length} color="bg-neon-green" />
          </div>

          {/* Integration Placeholders */}
          <div className="mt-6 pt-4 border-t border-dark-600/50">
            <p className="text-xs text-gray-500 mb-2">Integrations</p>
            <div className="space-y-2">
              {['Google Calendar', 'Notion', 'Trello'].map(name => (
                <div key={name} className="flex items-center gap-2 px-3 py-2 bg-dark-700 rounded-lg border border-dark-600 border-dashed">
                  <div className="w-6 h-6 rounded bg-dark-600 flex items-center justify-center">
                    <span className="text-xs text-gray-500">📎</span>
                  </div>
                  <span className="text-xs text-gray-500">{name}</span>
                  <span className="ml-auto text-xs text-gray-600">Connect</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="glass-card p-6">
          <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
            <Clock className="w-5 h-5 text-neon-blue" /> Focus vs Meetings (hrs)
          </h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={focusData} barGap={4}>
              <XAxis dataKey="day" tick={{ fill: '#9ca3af', fontSize: 12 }} axisLine={false} />
              <YAxis tick={{ fill: '#9ca3af', fontSize: 12 }} axisLine={false} />
              <Tooltip contentStyle={{ background: '#1a1a2e', border: '1px solid #2d2d44', borderRadius: '12px' }} />
              <Bar dataKey="focus" fill="#6366f1" radius={[6, 6, 0, 0]} name="Focus" />
              <Bar dataKey="meetings" fill="#f97316" radius={[6, 6, 0, 0]} name="Meetings" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="glass-card p-6">
          <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-neon-green" /> Daily Productivity Score
          </h3>
          <ResponsiveContainer width="100%" height={250}>
            <AreaChart data={taskCompletionData}>
              <defs>
                <linearGradient id="scoreGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#22c55e" stopOpacity={0.3} />
                  <stop offset="100%" stopColor="#22c55e" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="day" tick={{ fill: '#9ca3af', fontSize: 12 }} axisLine={false} />
              <YAxis domain={[0, 100]} tick={{ fill: '#9ca3af', fontSize: 12 }} axisLine={false} />
              <Tooltip contentStyle={{ background: '#1a1a2e', border: '1px solid #2d2d44', borderRadius: '12px' }} />
              <Area type="monotone" dataKey="score" stroke="#22c55e" fill="url(#scoreGrad)" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* AI Insight */}
      <div className="glass-card p-6 border border-accent/10">
        <div className="flex items-start gap-4">
          <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center flex-shrink-0">
            <TrendingUp className="w-5 h-5 text-accent-light" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-white mb-2">AI Productivity Analysis</h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              Your average productivity score is <span className="text-neon-green font-medium">{Math.round(avgProductivity)}/100</span>. 
              You've logged <span className="text-neon-blue font-medium">{totalFocusHours.toFixed(1)} hours</span> of focused work this week. 
              AI suggests scheduling deep work during your peak hours (9-12 PM) and batching meetings in the afternoon for optimal output.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function ProdStat({ icon: Icon, label, value, suffix, color, bg }) {
  return (
    <div className="stat-card glass-card-hover">
      <div className={`w-10 h-10 rounded-xl ${bg} flex items-center justify-center`}>
        <Icon className={`w-5 h-5 ${color}`} />
      </div>
      <p className="text-2xl font-bold text-white">{value}<span className="text-sm text-gray-500 font-normal ml-1">{suffix}</span></p>
      <p className="text-sm text-gray-500">{label}</p>
    </div>
  );
}

function PriorityBadge({ priority }) {
  const styles = {
    urgent: 'bg-red-500/15 text-red-400',
    high: 'bg-neon-orange/15 text-neon-orange',
    medium: 'bg-neon-yellow/15 text-neon-yellow',
    low: 'bg-gray-500/15 text-gray-400',
  };
  return (
    <span className={`badge ${styles[priority] || styles.medium}`}>
      {priority}
    </span>
  );
}

function StatusBar({ label, count, total, color }) {
  const pct = total > 0 ? Math.round((count / total) * 100) : 0;
  return (
    <div>
      <div className="flex justify-between mb-1">
        <span className="text-sm text-gray-400">{label}</span>
        <span className="text-sm font-medium text-white">{count}</span>
      </div>
      <div className="progress-bar">
        <div className={`progress-bar-fill ${color}`} style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}
