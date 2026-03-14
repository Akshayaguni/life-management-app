const API_BASE = '/api';

async function request(endpoint, options = {}) {
  const token = localStorage.getItem('token');
  const config = {
    headers: {
      'Content-Type': 'application/json',
      ...(token && { Authorization: `Bearer ${token}` }),
      ...options.headers,
    },
    ...options,
  };
  if (config.body && typeof config.body === 'object' && !(config.body instanceof FormData)) {
    config.body = JSON.stringify(config.body);
  }
  const res = await fetch(`${API_BASE}${endpoint}`, config);
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'Request failed');
  return data;
}

export const api = {
  // Auth
  login: (email, password) => request('/auth/login', { method: 'POST', body: { email, password } }),
  register: (name, email, password) => request('/auth/register', { method: 'POST', body: { name, email, password } }),
  getMe: () => request('/auth/me'),

  // Dashboard
  getDashboard: () => request('/dashboard'),

  // Health
  getHealthLogs: (params) => request(`/health?${new URLSearchParams(params || {})}`),
  getHealthSummary: () => request('/health/summary'),
  createHealthLog: (data) => request('/health', { method: 'POST', body: data }),
  updateHealthLog: (id, data) => request(`/health/${id}`, { method: 'PUT', body: data }),
  deleteHealthLog: (id) => request(`/health/${id}`, { method: 'DELETE' }),

  // Finance
  getTransactions: (params) => request(`/finance/transactions?${new URLSearchParams(params || {})}`),
  createTransaction: (data) => request('/finance/transactions', { method: 'POST', body: data }),
  deleteTransaction: (id) => request(`/finance/transactions/${id}`, { method: 'DELETE' }),
  getFinanceSummary: () => request('/finance/summary'),
  getFinancialGoals: () => request('/finance/goals'),
  createFinancialGoal: (data) => request('/finance/goals', { method: 'POST', body: data }),
  updateFinancialGoal: (id, data) => request(`/finance/goals/${id}`, { method: 'PATCH', body: data }),

  // Productivity
  getTasks: (params) => request(`/productivity/tasks?${new URLSearchParams(params || {})}`),
  createTask: (data) => request('/productivity/tasks', { method: 'POST', body: data }),
  updateTask: (id, data) => request(`/productivity/tasks/${id}`, { method: 'PATCH', body: data }),
  deleteTask: (id) => request(`/productivity/tasks/${id}`, { method: 'DELETE' }),
  getProductivitySummary: () => request('/productivity/summary'),
  getProductivityLogs: () => request('/productivity/logs'),

  // Goals
  getGoals: (params) => request(`/goals?${new URLSearchParams(params || {})}`),
  createGoal: (data) => request('/goals', { method: 'POST', body: data }),
  updateGoal: (id, data) => request(`/goals/${id}`, { method: 'PATCH', body: data }),
  deleteGoal: (id) => request(`/goals/${id}`, { method: 'DELETE' }),

  // Habits
  getHabits: () => request('/habits'),
  createHabit: (data) => request('/habits', { method: 'POST', body: data }),
  updateHabit: (id, data) => request(`/habits/${id}`, { method: 'PATCH', body: data }),
  completeHabit: (id, data) => request(`/habits/${id}/complete`, { method: 'POST', body: data || {} }),
  deleteHabit: (id) => request(`/habits/${id}`, { method: 'DELETE' }),

  // Learning
  getLearningItems: (params) => request(`/learning/items?${new URLSearchParams(params || {})}`),
  createLearningItem: (data) => request('/learning/items', { method: 'POST', body: data }),
  updateLearningItem: (id, data) => request(`/learning/items/${id}`, { method: 'PATCH', body: data }),
  deleteLearningItem: (id) => request(`/learning/items/${id}`, { method: 'DELETE' }),
  getStudyLogs: () => request('/learning/logs'),
  createStudyLog: (data) => request('/learning/logs', { method: 'POST', body: data }),
  getLearningSummary: () => request('/learning/summary'),

  // AI
  chat: (message, context) => request('/ai/chat', { method: 'POST', body: { message, context } }),
  getDailySummary: () => request('/ai/daily-summary'),
  getDailyPlan: () => request('/ai/daily-plan'),
  getPatterns: () => request('/ai/patterns'),
};
