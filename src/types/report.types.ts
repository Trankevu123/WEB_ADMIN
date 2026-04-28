// src/types/report.types.ts
export interface DailyTrend {
  date: string;
  income: number;
  expense: number;
}

export interface MonthlyTrend {
  month: string;
  income: number;
  expense: number;
}

export interface TopExpense {
  category: string;
  amount: number;
}

export interface ReportData {
  overview: {
    totalNewUsers: number;
    totalTransactions: number;
    totalIncome: number;
    totalExpense: number;
    netRevenue: number;
  };
  charts: {
    dailyTrend: DailyTrend[];
    topExpenses: TopExpense[];
    monthlyTrend: MonthlyTrend[];
  };
}