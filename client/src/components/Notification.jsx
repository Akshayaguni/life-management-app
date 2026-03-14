import { CheckCircle, AlertCircle, Info, X } from 'lucide-react';
import { useApp } from '../store/AppContext';

export default function Notification() {
  const { state, dispatch } = useApp();
  if (!state.notification) return null;

  const { message, type } = state.notification;
  const styles = {
    success: 'bg-neon-green/10 border-neon-green/30 text-neon-green',
    error: 'bg-red-500/10 border-red-500/30 text-red-400',
    info: 'bg-neon-blue/10 border-neon-blue/30 text-neon-blue',
    warning: 'bg-neon-orange/10 border-neon-orange/30 text-neon-orange',
  };
  const icons = { success: CheckCircle, error: AlertCircle, info: Info, warning: AlertCircle };
  const Icon = icons[type] || Info;

  return (
    <div className={`fixed top-4 right-4 z-50 flex items-center gap-3 px-4 py-3 rounded-xl border animate-slide-in ${styles[type] || styles.info}`}>
      <Icon className="w-5 h-5 flex-shrink-0" />
      <span className="text-sm font-medium">{message}</span>
      <button onClick={() => dispatch({ type: 'CLEAR_NOTIFICATION' })} className="ml-2 opacity-60 hover:opacity-100">
        <X className="w-4 h-4" />
      </button>
    </div>
  );
}
