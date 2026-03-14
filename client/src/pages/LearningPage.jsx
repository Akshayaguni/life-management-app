import { useState } from 'react';
import {
  BookOpen, GraduationCap, Clock, Trophy, Star,
  Play, CheckCircle2, BookMarked, Headphones, Video, Code
} from 'lucide-react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, PieChart, Pie, Cell } from 'recharts';
import { demoLearningItems, demoLearningSummary } from '../services/demoData';

const COLORS = ['#6366f1', '#22c55e', '#00d4ff', '#a855f7', '#f97316', '#ec4899'];
const typeIcons = {
  course: GraduationCap, book: BookMarked, article: BookOpen,
  video: Video, podcast: Headphones, project: Code,
};

export default function LearningPage() {
  const [filter, setFilter] = useState('all');
  const items = demoLearningItems;
  const summary = demoLearningSummary;

  const filtered = filter === 'all' ? items : items.filter(i => i.status === filter);

  const typeData = {};
  items.forEach(i => { typeData[i.type] = (typeData[i.type] || 0) + 1; });
  const typePieData = Object.entries(typeData).map(([name, value]) => ({ name, value }));

  const weeklyStudy = Array.from({ length: 7 }, (_, i) => ({
    day: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'][i],
    hours: 0.5 + Math.random() * 3,
  }));

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <LearnStat icon={BookOpen} label="Total Items" value={summary.totalItems} color="text-accent-light" bg="bg-accent/10" />
        <LearnStat icon={CheckCircle2} label="Completed" value={summary.completed} color="text-neon-green" bg="bg-neon-green/10" />
        <LearnStat icon={Clock} label="Hours Logged" value={summary.totalHoursLogged} color="text-neon-blue" bg="bg-neon-blue/10" />
        <LearnStat icon={Trophy} label="Monthly Study" value={`${summary.monthlyStudyHours}h`} color="text-neon-purple" bg="bg-neon-purple/10" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Learning Items */}
        <div className="glass-card p-6 lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-white flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-accent-light" /> Learning Items
            </h3>
            <div className="flex gap-1">
              {['all', 'in-progress', 'completed', 'not-started'].map(f => (
                <button
                  key={f}
                  className={`px-3 py-1 rounded-lg text-xs font-medium transition-all ${
                    filter === f ? 'bg-accent text-white' : 'bg-dark-700 text-gray-400 hover:text-white'
                  }`}
                  onClick={() => setFilter(f)}
                >
                  {f === 'all' ? 'All' : f.replace('-', ' ').replace(/\b\w/g, c => c.toUpperCase())}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-3 max-h-[480px] overflow-y-auto">
            {filtered.map(item => {
              const Icon = typeIcons[item.type] || BookOpen;
              return (
                <div key={item._id} className="p-4 bg-dark-700/30 rounded-xl hover:bg-dark-700/50 transition-colors">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center flex-shrink-0">
                      <Icon className="w-5 h-5 text-accent-light" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="text-sm font-semibold text-white truncate">{item.title}</h4>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-xs text-gray-500 capitalize">{item.type}</span>
                        {item.platform && <span className="text-xs text-gray-600">· {item.platform}</span>}
                        {item.category && <span className="text-xs text-gray-600">· {item.category}</span>}
                      </div>
                      <div className="flex items-center gap-3 mt-2">
                        <div className="flex-1 progress-bar">
                          <div
                            className="progress-bar-fill bg-accent"
                            style={{ width: `${item.progress}%` }}
                          />
                        </div>
                        <span className="text-xs font-medium text-gray-400">{item.progress}%</span>
                      </div>
                      <div className="flex items-center gap-3 mt-2">
                        <span className="text-xs text-gray-500">{item.loggedHours}/{item.totalHours}h</span>
                        {item.rating && (
                          <span className="flex items-center gap-0.5 text-xs text-neon-yellow">
                            {Array.from({ length: item.rating }, (_, i) => <Star key={i} className="w-3 h-3 fill-current" />)}
                          </span>
                        )}
                        <span className={`badge ml-auto ${
                          item.status === 'completed' ? 'badge-green' :
                          item.status === 'in-progress' ? 'badge-blue' : 'badge-purple'
                        }`}>
                          {item.status.replace('-', ' ')}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right column */}
        <div className="space-y-6">
          {/* Type Distribution */}
          <div className="glass-card p-6">
            <h3 className="text-sm font-semibold text-white mb-4">By Type</h3>
            <ResponsiveContainer width="100%" height={180}>
              <PieChart>
                <Pie data={typePieData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={65} innerRadius={40}>
                  {typePieData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                </Pie>
                <Tooltip contentStyle={{ background: '#1a1a2e', border: '1px solid #2d2d44', borderRadius: '12px' }} />
              </PieChart>
            </ResponsiveContainer>
            <div className="flex flex-wrap gap-2 justify-center">
              {typePieData.map((t, i) => (
                <span key={t.name} className="flex items-center gap-1 text-xs text-gray-400">
                  <span className="w-2 h-2 rounded-full" style={{ background: COLORS[i % COLORS.length] }} />
                  {t.name}
                </span>
              ))}
            </div>
          </div>

          {/* Weekly Study Hours */}
          <div className="glass-card p-6">
            <h3 className="text-sm font-semibold text-white mb-4">Weekly Study Hours</h3>
            <ResponsiveContainer width="100%" height={180}>
              <BarChart data={weeklyStudy}>
                <XAxis dataKey="day" tick={{ fill: '#9ca3af', fontSize: 11 }} axisLine={false} />
                <YAxis tick={{ fill: '#9ca3af', fontSize: 11 }} axisLine={false} />
                <Tooltip contentStyle={{ background: '#1a1a2e', border: '1px solid #2d2d44', borderRadius: '12px' }} />
                <Bar dataKey="hours" fill="#a855f7" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* AI Learning Recommendation */}
      <div className="glass-card p-6 border border-accent/10">
        <div className="flex items-start gap-4">
          <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center flex-shrink-0">
            <GraduationCap className="w-5 h-5 text-accent-light" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-white mb-2">AI Learning Recommendations</h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              Based on your goals in <span className="text-neon-purple font-medium">Machine Learning</span> and your current progress, 
              I recommend focusing on completing your ML Specialization first (65% done). 
              After that, consider starting practical projects to apply your knowledge. 
              Your optimal study window is <span className="text-neon-blue font-medium">2-4 PM</span> based on your schedule patterns.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function LearnStat({ icon: Icon, label, value, color, bg }) {
  return (
    <div className="stat-card glass-card-hover">
      <div className={`w-10 h-10 rounded-xl ${bg} flex items-center justify-center`}>
        <Icon className={`w-5 h-5 ${color}`} />
      </div>
      <p className="text-2xl font-bold text-white">{value}</p>
      <p className="text-sm text-gray-500">{label}</p>
    </div>
  );
}
