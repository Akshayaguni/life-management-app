import {
  Calendar, Briefcase, BookOpen, Heart, Coffee, Moon,
  Sun, Clock, Dumbbell, Utensils, PenTool, Sparkles
} from 'lucide-react';
import { demoDailyPlan } from '../services/demoData';

const typeConfig = {
  routine: { icon: Coffee, color: 'text-gray-400', bg: 'bg-gray-500/10', bar: 'bg-gray-500' },
  work: { icon: Briefcase, color: 'text-neon-blue', bg: 'bg-neon-blue/10', bar: 'bg-neon-blue' },
  learning: { icon: BookOpen, color: 'text-neon-purple', bg: 'bg-neon-purple/10', bar: 'bg-neon-purple' },
  health: { icon: Dumbbell, color: 'text-neon-green', bg: 'bg-neon-green/10', bar: 'bg-neon-green' },
  personal: { icon: PenTool, color: 'text-neon-pink', bg: 'bg-neon-pink/10', bar: 'bg-neon-pink' },
  break: { icon: Sun, color: 'text-neon-yellow', bg: 'bg-neon-yellow/10', bar: 'bg-neon-yellow' },
  sleep: { icon: Moon, color: 'text-neon-blue', bg: 'bg-neon-blue/10', bar: 'bg-neon-blue' },
};

export default function PlannerPage() {
  const plan = demoDailyPlan;

  const now = new Date();
  const currentMinutes = now.getHours() * 60 + now.getMinutes();

  // Group by time of day
  const morning = plan.schedule.filter(s => timeToMinutes(s.time) < 720); // before 12:00
  const afternoon = plan.schedule.filter(s => timeToMinutes(s.time) >= 720 && timeToMinutes(s.time) < 1020); // 12:00-17:00
  const evening = plan.schedule.filter(s => timeToMinutes(s.time) >= 1020); // after 17:00

  // Calculate time allocation
  const timeAlloc = {};
  plan.schedule.forEach(s => {
    timeAlloc[s.type] = (timeAlloc[s.type] || 0) + s.duration;
  });

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="glass-card p-6 glow-border">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-accent to-neon-purple flex items-center justify-center animate-float">
            <Calendar className="w-7 h-7 text-white" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-white">AI Daily Planner</h2>
            <p className="text-gray-400 text-sm">
              AI-generated schedule based on your energy levels, goals, and pending tasks.
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Timeline */}
        <div className="lg:col-span-3 space-y-6">
          <TimeSection title="Morning" icon={Sun} data={morning} currentMinutes={currentMinutes} />
          <TimeSection title="Afternoon" icon={Coffee} data={afternoon} currentMinutes={currentMinutes} />
          <TimeSection title="Evening" icon={Moon} data={evening} currentMinutes={currentMinutes} />
        </div>

        {/* Sidebar */}
        <div className="space-y-4">
          {/* Time Allocation */}
          <div className="glass-card p-5">
            <h3 className="text-sm font-semibold text-white mb-4">Time Allocation</h3>
            <div className="space-y-3">
              {Object.entries(timeAlloc)
                .sort(([, a], [, b]) => b - a)
                .map(([type, minutes]) => {
                  const config = typeConfig[type] || typeConfig.routine;
                  const Icon = config.icon;
                  const hours = (minutes / 60).toFixed(1);
                  return (
                    <div key={type} className="flex items-center gap-3">
                      <div className={`w-8 h-8 rounded-lg ${config.bg} flex items-center justify-center`}>
                        <Icon className={`w-4 h-4 ${config.color}`} />
                      </div>
                      <div className="flex-1">
                        <div className="flex justify-between">
                          <span className="text-xs text-gray-400 capitalize">{type}</span>
                          <span className="text-xs text-gray-500">{hours}h</span>
                        </div>
                        <div className="progress-bar mt-1">
                          <div className={`progress-bar-fill ${config.bar}`} style={{ width: `${(minutes / 540) * 100}%` }} />
                        </div>
                      </div>
                    </div>
                  );
                })}
            </div>
          </div>

          {/* Tips */}
          <div className="glass-card p-5">
            <h3 className="text-sm font-semibold text-white mb-3 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-accent-light" /> AI Tips
            </h3>
            <div className="space-y-3">
              {[
                'Deep work is scheduled during your peak focus hours (8:30-11:00 AM).',
                'Exercise is placed before dinner for optimal energy and sleep.',
                'Learning sessions are kept to 60 min for maximum retention.',
              ].map((tip, i) => (
                <p key={i} className="text-xs text-gray-400 leading-relaxed flex gap-2">
                  <span className="text-accent-light flex-shrink-0">•</span>
                  {tip}
                </p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function TimeSection({ title, icon: SectionIcon, data, currentMinutes }) {
  if (data.length === 0) return null;

  return (
    <div>
      <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-3 flex items-center gap-2">
        <SectionIcon className="w-4 h-4" /> {title}
      </h3>
      <div className="space-y-2">
        {data.map((item, i) => {
          const config = typeConfig[item.type] || typeConfig.routine;
          const Icon = config.icon;
          const startMin = timeToMinutes(item.time);
          const endMin = startMin + item.duration;
          const isCurrent = currentMinutes >= startMin && currentMinutes < endMin;
          const isPast = currentMinutes >= endMin;

          return (
            <div
              key={i}
              className={`flex items-center gap-4 p-4 rounded-xl transition-all ${
                isCurrent ? 'glass-card glow-border' : isPast ? 'bg-dark-800/30 opacity-60' : 'bg-dark-800/50 hover:bg-dark-700/50'
              }`}
            >
              {/* Time */}
              <div className="w-16 text-right flex-shrink-0">
                <p className={`text-sm font-mono font-medium ${isCurrent ? 'text-accent-light' : 'text-gray-400'}`}>
                  {item.time}
                </p>
                <p className="text-xs text-gray-600">{item.duration}m</p>
              </div>

              {/* Divider */}
              <div className="flex flex-col items-center gap-1">
                <div className={`w-3 h-3 rounded-full border-2 ${
                  isCurrent ? 'border-accent bg-accent animate-pulse' : isPast ? 'border-neon-green bg-neon-green' : 'border-dark-500 bg-dark-700'
                }`} />
                {i < data.length - 1 && <div className="w-0.5 h-8 bg-dark-600" />}
              </div>

              {/* Content */}
              <div className="flex items-center gap-3 flex-1">
                <div className={`w-9 h-9 rounded-lg ${config.bg} flex items-center justify-center`}>
                  <Icon className={`w-4 h-4 ${config.color}`} />
                </div>
                <div>
                  <p className={`text-sm font-medium ${isCurrent ? 'text-white' : isPast ? 'text-gray-500' : 'text-gray-300'}`}>
                    {item.activity}
                  </p>
                  <span className={`badge mt-1 capitalize ${
                    item.type === 'work' ? 'badge-blue' :
                    item.type === 'learning' ? 'badge-purple' :
                    item.type === 'health' ? 'badge-green' :
                    item.type === 'personal' ? 'badge-pink' :
                    item.type === 'break' ? 'badge-yellow' : 'badge-blue'
                  }`}>
                    {item.type}
                  </span>
                </div>
              </div>

              {isCurrent && (
                <span className="badge badge-green animate-pulse">Now</span>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

function timeToMinutes(timeStr) {
  const [h, m] = timeStr.split(':').map(Number);
  return h * 60 + m;
}
