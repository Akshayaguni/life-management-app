import { Brain, TrendingUp, Heart, DollarSign, ListTodo, Flame, BookOpen, Lightbulb } from 'lucide-react';
import { demoPatterns } from '../services/demoData';

const typeConfig = {
  productivity: { icon: ListTodo, color: 'text-neon-green', bg: 'bg-neon-green/10', border: 'border-neon-green/20' },
  health: { icon: Heart, color: 'text-neon-blue', bg: 'bg-neon-blue/10', border: 'border-neon-blue/20' },
  finance: { icon: DollarSign, color: 'text-neon-orange', bg: 'bg-neon-orange/10', border: 'border-neon-orange/20' },
  habits: { icon: Flame, color: 'text-neon-pink', bg: 'bg-neon-pink/10', border: 'border-neon-pink/20' },
  learning: { icon: BookOpen, color: 'text-neon-purple', bg: 'bg-neon-purple/10', border: 'border-neon-purple/20' },
};

export default function PatternsPage() {
  const patterns = demoPatterns;

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="glass-card p-6 glow-border">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-accent to-neon-purple flex items-center justify-center animate-float">
            <Brain className="w-7 h-7 text-white" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-white">AI Pattern Detection</h2>
            <p className="text-gray-400 text-sm">AI analyzes your historical data to discover behavioral patterns and insights.</p>
          </div>
        </div>
      </div>

      {/* Insights Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {patterns.insights.map((insight, i) => {
          const config = typeConfig[insight.type] || typeConfig.productivity;
          const Icon = config.icon;
          const confidencePct = Math.round(insight.confidence * 100);

          return (
            <div key={i} className={`glass-card p-5 border ${config.border} hover:shadow-lg transition-all`}>
              <div className="flex items-start gap-4">
                <div className={`w-10 h-10 rounded-xl ${config.bg} flex items-center justify-center flex-shrink-0`}>
                  <Icon className={`w-5 h-5 ${config.color}`} />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-2">
                    <span className={`badge ${
                      insight.type === 'productivity' ? 'badge-green' :
                      insight.type === 'health' ? 'badge-blue' :
                      insight.type === 'finance' ? 'badge-orange' :
                      insight.type === 'habits' ? 'badge-pink' : 'badge-purple'
                    } capitalize`}>
                      {insight.type}
                    </span>
                    <span className="text-xs text-gray-500">
                      {confidencePct}% confidence
                    </span>
                  </div>
                  <p className="text-sm text-gray-300 leading-relaxed">{insight.message}</p>
                  <div className="mt-3 progress-bar">
                    <div
                      className="progress-bar-fill"
                      style={{
                        width: `${confidencePct}%`,
                        backgroundColor: config.color.includes('green') ? '#22c55e' :
                                        config.color.includes('blue') ? '#00d4ff' :
                                        config.color.includes('orange') ? '#f97316' :
                                        config.color.includes('pink') ? '#ec4899' : '#a855f7'
                      }}
                    />
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* How it works */}
      <div className="glass-card p-6">
        <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
          <Lightbulb className="w-5 h-5 text-neon-yellow" /> How AI Pattern Detection Works
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            { step: '1', title: 'Data Collection', desc: 'The system continuously collects data from your health, finance, productivity, and habit logs.' },
            { step: '2', title: 'Analysis', desc: 'AI algorithms analyze correlations, trends, and anomalies across all your life categories.' },
            { step: '3', title: 'Insights', desc: 'Actionable patterns are surfaced with confidence scores so you can make informed decisions.' },
          ].map(item => (
            <div key={item.step} className="p-4 bg-dark-700/30 rounded-xl">
              <div className="w-8 h-8 rounded-lg bg-accent/15 flex items-center justify-center mb-3">
                <span className="text-sm font-bold text-accent-light">{item.step}</span>
              </div>
              <h4 className="text-sm font-semibold text-white mb-1">{item.title}</h4>
              <p className="text-xs text-gray-500 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
