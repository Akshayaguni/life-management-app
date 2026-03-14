import { useApp } from './store/AppContext';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import ChatPanel from './components/ChatPanel';
import Notification from './components/Notification';
import LoginPage from './pages/LoginPage';
import DashboardPage from './pages/DashboardPage';
import AssistantPage from './pages/AssistantPage';
import HealthPage from './pages/HealthPage';
import FinancePage from './pages/FinancePage';
import ProductivityPage from './pages/ProductivityPage';
import GoalsHabitsPage from './pages/GoalsHabitsPage';
import LearningPage from './pages/LearningPage';
import LifeScorePage from './pages/LifeScorePage';
import PatternsPage from './pages/PatternsPage';
import PlannerPage from './pages/PlannerPage';

const pages = {
  dashboard: DashboardPage,
  assistant: AssistantPage,
  health: HealthPage,
  finance: FinancePage,
  productivity: ProductivityPage,
  goals: GoalsHabitsPage,
  learning: LearningPage,
  lifescore: LifeScorePage,
  patterns: PatternsPage,
  planner: PlannerPage,
};

export default function App() {
  const { state } = useApp();

  if (!state.token) {
    return <LoginPage />;
  }

  const PageComponent = pages[state.currentPage] || DashboardPage;

  return (
    <div className="flex h-screen bg-dark-900 text-gray-100 overflow-hidden">
      <Sidebar />

      <div className="flex-1 flex flex-col overflow-hidden">
        <Header />
        <main className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-8">
          <PageComponent />
        </main>
      </div>

      <ChatPanel />
      <Notification />
    </div>
  );
}
