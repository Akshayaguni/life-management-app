import { Menu, Bell, Search, Sparkles } from 'lucide-react';
import { useApp } from '../store/AppContext';

export default function Header() {
  const { state, dispatch } = useApp();

  const pageTitle = {
    dashboard: 'Dashboard',
    assistant: 'AI Daily Assistant',
    health: 'Health Dashboard',
    finance: 'Finance Dashboard',
    productivity: 'Productivity & Work',
    goals: 'Goals & Habits',
    learning: 'Learning Tracker',
    lifescore: 'Life Score',
    patterns: 'AI Pattern Detection',
    planner: 'Daily Life Planner',
  }[state.currentPage] || 'Dashboard';

  return (
    <header className="sticky top-0 z-20 bg-dark-900/80 backdrop-blur-xl border-b border-dark-600/50 px-6 py-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button
            className="lg:hidden text-gray-400 hover:text-white p-1"
            onClick={() => dispatch({ type: 'TOGGLE_SIDEBAR' })}
          >
            <Menu className="w-6 h-6" />
          </button>
          <div>
            <h2 className="text-xl font-bold text-white">{pageTitle}</h2>
            <p className="text-sm text-gray-500">
              {new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {/* AI Quick Action */}
          <button
            className="hidden sm:flex items-center gap-2 px-4 py-2 bg-accent/10 border border-accent/20 rounded-xl text-accent-light hover:bg-accent/20 transition-all duration-200"
            onClick={() => dispatch({ type: 'TOGGLE_CHAT' })}
          >
            <Sparkles className="w-4 h-4" />
            <span className="text-sm font-medium">Ask AI</span>
          </button>

          {/* Notifications */}
          <button className="relative p-2 text-gray-400 hover:text-white hover:bg-dark-700 rounded-xl transition-all">
            <Bell className="w-5 h-5" />
            <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-neon-pink" />
          </button>

          {/* User avatar */}
          <div className="flex items-center gap-3 pl-3 border-l border-dark-600">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-accent to-neon-purple flex items-center justify-center text-white text-sm font-bold">
              {state.user?.name?.[0] || 'A'}
            </div>
            <div className="hidden md:block">
              <p className="text-sm font-medium text-white">{state.user?.name || 'Alex'}</p>
              <p className="text-xs text-gray-500">Premium</p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
