// src/types/dashboard.types.ts
export interface DashboardKPI {
  totalUsers: number;
  totalTransactions: number;
  totalMoneyFlow: number;
  pendingFeedbacks: number;
}

export interface RecentUser {
  key: string;
  name: string;
  email: string;
  date: string;
}

export interface ChartData {
  userGrowth: { name: string; users: number }[];
  transactionRatio: { name: string; value: number }[];
}

export interface RecentFeedback {
  key: string;
  user: string;
  issue: string;
  type: string;
  status: string;
}

export interface DashboardStats {
  kpi: DashboardKPI;
  recentUsers: RecentUser[];
  charts: ChartData;
  recentFeedbacks: RecentFeedback[];
}