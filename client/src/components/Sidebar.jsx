import {
  LayoutDashboard, Heart, DollarSign, ListTodo, Target, BookOpen,
  Trophy, Brain, Calendar, MessageCircle, Settings, LogOut, Menu, Sparkles, X
} from 'lucide-react';
import { useApp } from '../store/AppContext';

const navItems = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'assistant', label: 'AI Assistant', icon: Sparkles },
  { id: 'health', label: 'Health', icon: Heart },
  { id: 'finance', label: 'Finance', icon: DollarSign },
  { id: 'productivity', label: 'Productivity', icon: ListTodo },
  { id: 'goals', label: 'Goals & Habits', icon: Target },
  { id: 'learning', label: 'Learning', icon: BookOpen },
  { id: 'lifescore', label: 'Life Score', icon: Trophy },
  { id: 'patterns', label: 'AI Patterns', icon: Brain },
  { id: 'planner', label: 'Daily Planner', icon: Calendar },
];

export default function Sidebar() {
  const { state, dispatch } = useApp();

  return (
    <>
      {/* Mobile overlay */}
      {state.sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-30 lg:hidden"
          onClick={() => dispatch({ type: 'TOGGLE_SIDEBAR' })}
        />
      )}

      <aside className={`
        fixed top-0 left-0 z-40 h-full w-72 bg-dark-800/90 backdrop-blur-xl border-r border-dark-600/50
        flex flex-col transition-transform duration-300 ease-in-out
        lg:translate-x-0 lg:static lg:z-auto
        ${state.sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        {/* Logo */}
        <div className="p-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-accent to-neon-purple flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-lg font-bold gradient-text">Life Dashboard</h1>
              <p className="text-xs text-gray-500">AI Control Panel</p>
            </div>
          </div>
          <button
            className="lg:hidden text-gray-400 hover:text-white"
            onClick={() => dispatch({ type: 'TOGGLE_SIDEBAR' })}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-4 py-2 space-y-1 overflow-y-auto">
          {navItems.map(item => (
            <button
              key={item.id}
              className={`nav-item w-full text-left ${state.currentPage === item.id ? 'active' : ''}`}
              onClick={() => {
                dispatch({ type: 'SET_PAGE', payload: item.id });
                if (window.innerWidth < 1024) dispatch({ type: 'TOGGLE_SIDEBAR' });
              }}
            >
              <item.icon className="w-5 h-5 flex-shrink-0" />
              <span className="text-sm font-medium">{item.label}</span>
            </button>
          ))}
        </nav>

        {/* Bottom section */}
        <div className="p-4 border-t border-dark-600/50">
          <button
            className="nav-item w-full text-left"
            onClick={() => dispatch({ type: 'TOGGLE_CHAT' })}
          >
            <MessageCircle className="w-5 h-5" />
            <span className="text-sm font-medium">AI Chat</span>
            <span className="ml-auto w-2 h-2 rounded-full bg-neon-green animate-pulse" />
          </button>
          <button
            className="nav-item w-full text-left mt-1"
            onClick={() => dispatch({ type: 'LOGOUT' })}
          >
            <LogOut className="w-5 h-5" />
            <span className="text-sm font-medium">Sign Out</span>
          </button>
        </div>
      </aside>
    </>
  );
}
