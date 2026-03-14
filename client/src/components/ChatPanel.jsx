import { useState, useRef, useEffect } from 'react';
import { X, Send, Sparkles, User, Loader2 } from 'lucide-react';
import { useApp } from '../store/AppContext';

const fallbackResponses = {
  hello: "Hello! I'm your AI life assistant. I can help with health, productivity, finances, goals, and more. What would you like to work on?",
  sleep: "Quality sleep is crucial. Aim for 7-9 hours. Keep a consistent schedule, avoid screens 1 hour before bed, and keep your room cool. Your recent data suggests focusing on earlier bedtimes.",
  productive: "Try time-blocking your day. Your data shows you're most productive between 9-12 AM. Schedule deep work then and batch meetings for the afternoon.",
  exercise: "Consistency beats intensity. Aim for 150 min/week of moderate exercise. Your workout frequency has been good — keep mixing cardio with strength training.",
  budget: "Your savings rate is solid. Consider automating savings transfers. I notice weekend spending spikes — try setting a weekend budget to improve further.",
  goal: "Use SMART goals. Break them into weekly milestones. Your half-marathon training is on track — focus on gradually increasing your running distance.",
  habit: "Habit stacking works great — attach new habits to existing ones. Your meditation streak is impressive at 15 days. Don't break the chain!",
  learn: "Active recall and spaced repetition are most effective. Your ML course is 65% done — dedicate 30 min daily to finish by your deadline.",
  stress: "Your stress levels have been moderate. Try 4-7-8 breathing, regular meditation, and nature walks. Exercise is a proven stress reducer.",
  default: "I can help with:\n• Health & wellness\n• Productivity tips\n• Financial guidance\n• Goal setting\n• Learning strategies\n• Habit building\n\nWhat area interests you?",
};

function getResponse(message) {
  const lower = message.toLowerCase();
  for (const [key, response] of Object.entries(fallbackResponses)) {
    if (key !== 'default' && lower.includes(key)) return response;
  }
  if (lower.includes('hi') || lower.includes('hey')) return fallbackResponses.hello;
  if (lower.includes('focus') || lower.includes('work')) return fallbackResponses.productive;
  if (lower.includes('money') || lower.includes('save') || lower.includes('spend')) return fallbackResponses.budget;
  if (lower.includes('read') || lower.includes('study') || lower.includes('course')) return fallbackResponses.learn;
  if (lower.includes('fitness') || lower.includes('workout') || lower.includes('run')) return fallbackResponses.exercise;
  if (lower.includes('anxious') || lower.includes('overwhelm')) return fallbackResponses.stress;
  if (lower.includes('motivat')) return "Motivation follows action. Start with just 2 minutes of any task. Once you begin, momentum builds naturally. Your consistency this month has been improving!";
  if (lower.includes('score') || lower.includes('life score')) return "Your Life Score is 72/100, grade B. Your strongest area is Finance (82), while Productivity (68) has the most room for improvement. Focus on blocking deep work time to boost it.";
  if (lower.includes('plan') || lower.includes('schedule')) return "Based on your patterns, I recommend: Deep work 8:30-11 AM, meetings after lunch, exercise at 4:30 PM, and learning at 2 PM. Check the Daily Planner for your full AI-optimized schedule.";
  return fallbackResponses.default;
}

export default function ChatPanel() {
  const { state, dispatch } = useApp();
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      content: `Hello${state.user?.name ? `, ${state.user.name}` : ''}! I'm your AI life assistant. Ask me about health, productivity, finances, goals, or anything about optimizing your life. 🚀`,
    },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = async () => {
    const text = input.trim();
    if (!text || loading) return;

    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: text }]);
    setLoading(true);

    // Simulate AI thinking delay
    await new Promise(resolve => setTimeout(resolve, 500 + Math.random() * 1000));
    const response = getResponse(text);
    setMessages(prev => [...prev, { role: 'assistant', content: response }]);
    setLoading(false);
  };

  if (!state.chatOpen) return null;

  return (
    <div className="fixed bottom-0 right-0 z-50 w-full sm:w-[420px] h-[600px] sm:m-4 flex flex-col glass-card shadow-2xl shadow-black/50 border border-dark-500/50 animate-slide-in sm:rounded-2xl overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between px-5 py-4 border-b border-dark-600/50 bg-dark-800/80">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-accent to-neon-purple flex items-center justify-center">
            <Sparkles className="w-4 h-4 text-white" />
          </div>
          <div>
            <h3 className="text-sm font-semibold text-white">AI Life Assistant</h3>
            <p className="text-xs text-neon-green flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-neon-green" /> Online
            </p>
          </div>
        </div>
        <button
          className="p-1.5 hover:bg-dark-700 rounded-lg transition-colors"
          onClick={() => dispatch({ type: 'TOGGLE_CHAT' })}
        >
          <X className="w-5 h-5 text-gray-400" />
        </button>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((msg, i) => (
          <div key={i} className={`flex gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
            <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${
              msg.role === 'assistant' ? 'bg-accent/15' : 'bg-dark-600'
            }`}>
              {msg.role === 'assistant'
                ? <Sparkles className="w-4 h-4 text-accent-light" />
                : <User className="w-4 h-4 text-gray-400" />
              }
            </div>
            <div className={`max-w-[80%] px-4 py-3 rounded-2xl text-sm leading-relaxed ${
              msg.role === 'assistant'
                ? 'bg-dark-700/60 text-gray-300 rounded-tl-none'
                : 'bg-accent/15 text-gray-200 rounded-tr-none'
            }`}>
              {msg.content.split('\n').map((line, j) => (
                <p key={j} className={j > 0 ? 'mt-1' : ''}>{line}</p>
              ))}
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex gap-3">
            <div className="w-8 h-8 rounded-lg bg-accent/15 flex items-center justify-center flex-shrink-0">
              <Sparkles className="w-4 h-4 text-accent-light" />
            </div>
            <div className="bg-dark-700/60 px-4 py-3 rounded-2xl rounded-tl-none">
              <Loader2 className="w-4 h-4 text-gray-500 animate-spin" />
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Quick suggestions */}
      <div className="px-4 pb-2 flex gap-2 overflow-x-auto no-scrollbar">
        {['How did I sleep?', 'Productivity tips', 'My life score', 'Plan my day'].map(s => (
          <button
            key={s}
            className="px-3 py-1.5 bg-dark-700 hover:bg-dark-600 rounded-lg text-xs text-gray-400 hover:text-white transition-colors whitespace-nowrap flex-shrink-0"
            onClick={() => { setInput(s); }}
          >
            {s}
          </button>
        ))}
      </div>

      {/* Input */}
      <div className="p-4 pt-2 border-t border-dark-600/50">
        <div className="flex items-center gap-2">
          <input
            type="text"
            className="input-field flex-1"
            placeholder="Ask me anything..."
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && handleSend()}
          />
          <button
            className="btn-primary p-2.5"
            onClick={handleSend}
            disabled={loading || !input.trim()}
          >
            <Send className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
