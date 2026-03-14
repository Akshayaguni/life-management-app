import { useState, useEffect } from 'react';
import { Sparkles, Sun, Moon, Zap, Target, Brain, Heart, Coffee, ArrowRight, CheckCircle2 } from 'lucide-react';
import { useApp } from '../store/AppContext';
import { demoDailySummary } from '../services/demoData';

export default function AssistantPage() {
  const { state } = useApp();
  const [summary, setSummary] = useState(null);

  useEffect(() => {
    setSummary(demoDailySummary());
  }, []);

  if (!summary) return <LoadingSkeleton />;

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Main Greeting Card */}
      <div className="glass-card p-8 glow-border relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-accent/10 to-neon-purple/10 rounded-full -translate-y-1/2 translate-x-1/2" />
        <div className="relative">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-accent to-neon-purple flex items-center justify-center animate-float">
              <Sparkles className="w-7 h-7 text-white" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-white">{summary.greeting}</h2>
              <p className="text-gray-400 text-sm">Here's your AI-powered daily briefing</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            <div className="flex items-center gap-3 p-3 bg-dark-700/50 rounded-xl">
              <Zap className={`w-5 h-5 ${
                summary.energyLevel === 'high' ? 'text-neon-green' :
                summary.energyLevel === 'moderate' ? 'text-neon-yellow' : 'text-neon-orange'
              }`} />
              <div>
                <p className="text-xs text-gray-500">Energy Level</p>
                <p className="text-sm font-semibold text-white capitalize">{summary.energyLevel}</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-3 bg-dark-700/50 rounded-xl">
              <Brain className="w-5 h-5 text-accent-light" />
              <div>
                <p className="text-xs text-gray-500">Recommended Focus</p>
                <p className="text-sm font-semibold text-white capitalize">{summary.recommendedFocus.replace('-', ' ')}</p>
              </div>
            </div>
          </div>

          <p className="text-gray-300 text-base leading-relaxed italic border-l-2 border-accent/30 pl-4">
            "{summary.motivation}"
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Sleep Analysis */}
        <DetailCard
          icon={Moon}
          iconColor="text-neon-blue"
          iconBg="bg-neon-blue/10"
          title="Sleep Analysis"
          content={summary.sleepAnalysis}
        />

        {/* Productivity Tip */}
        <DetailCard
          icon={Zap}
          iconColor="text-neon-green"
          iconBg="bg-neon-green/10"
          title="Productivity Insight"
          content={summary.productivityTip}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Today's Priorities */}
        <div className="glass-card p-6">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-10 h-10 rounded-xl bg-neon-orange/10 flex items-center justify-center">
              <Target className="w-5 h-5 text-neon-orange" />
            </div>
            <h3 className="text-lg font-semibold text-white">Today's Priorities</h3>
          </div>
          <div className="space-y-3">
            {summary.priorities.map((priority, i) => (
              <div key={i} className="flex items-start gap-3 p-4 bg-dark-700/30 rounded-xl hover:bg-dark-700/50 transition-colors group">
                <div className="w-8 h-8 rounded-lg bg-accent/15 flex items-center justify-center flex-shrink-0 group-hover:bg-accent/25 transition-colors">
                  <span className="text-sm font-bold text-accent-light">{i + 1}</span>
                </div>
                <div className="flex-1">
                  <p className="text-sm text-gray-200">{priority}</p>
                </div>
                <button className="opacity-0 group-hover:opacity-100 transition-opacity p-1 hover:bg-dark-600 rounded-lg">
                  <CheckCircle2 className="w-5 h-5 text-gray-500 hover:text-neon-green" />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Habit Reminders */}
        <div className="glass-card p-6">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-10 h-10 rounded-xl bg-neon-purple/10 flex items-center justify-center">
              <Heart className="w-5 h-5 text-neon-purple" />
            </div>
            <h3 className="text-lg font-semibold text-white">Habit Reminders</h3>
          </div>
          <div className="space-y-3">
            {summary.habitReminders.map((reminder, i) => (
              <div key={i} className="flex items-center gap-3 p-4 bg-dark-700/30 rounded-xl hover:bg-dark-700/50 transition-colors">
                <div className="w-2 h-2 rounded-full bg-neon-purple flex-shrink-0" />
                <p className="text-sm text-gray-200">{reminder}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* AI Recommendation */}
      <div className="glass-card p-6 border border-accent/10">
        <div className="flex items-start gap-4">
          <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center flex-shrink-0">
            <Brain className="w-5 h-5 text-accent-light" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-white mb-2">AI Recommendation</h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              Based on your current energy level ({summary.energyLevel}) and pending tasks, I recommend starting with 
              <span className="text-accent-light font-medium"> focused deep work </span>
              for the first 2 hours of your day. Then switch to lighter tasks and meetings. 
              Schedule your exercise in the {summary.energyLevel === 'high' ? 'morning' : 'evening'} for optimal results.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function DetailCard({ icon: Icon, iconColor, iconBg, title, content }) {
  return (
    <div className="glass-card p-6">
      <div className="flex items-center gap-3 mb-4">
        <div className={`w-10 h-10 rounded-xl ${iconBg} flex items-center justify-center`}>
          <Icon className={`w-5 h-5 ${iconColor}`} />
        </div>
        <h3 className="text-lg font-semibold text-white">{title}</h3>
      </div>
      <p className="text-gray-400 text-sm leading-relaxed">{content}</p>
    </div>
  );
}

function LoadingSkeleton() {
  return (
    <div className="space-y-6 animate-pulse">
      <div className="glass-card p-8 h-48" />
      <div className="grid grid-cols-2 gap-6">
        <div className="glass-card p-6 h-36" />
        <div className="glass-card p-6 h-36" />
      </div>
    </div>
  );
}
