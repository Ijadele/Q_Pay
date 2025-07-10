export interface DashBoardMonthlyStat {
    month: string;
    sales: number;
    purchases: number;
}

export interface DashboardResponse {
  success: boolean;
  message: string;
  data: DashboardMonthlyStat[];
};

export interface AnalyticsStats {
  month: string;
  revenue: number;
  profit: number;
};

export interface AnalyticResponse {
  success: boolean;
  message: string;
  data: AnalyticsStats [];
};

export interface DashboardSummaryStats {
  totalProfit: number;
  revenue: number;
  sales: number;
};

export interface DashboardSummaryResponse {
  success: boolean;
  message: string;
  data: DashboardSummaryStats;
};

export interface DashboardInventoryStats {
  productQuantity: number;
  categories: number;
};

export interface DashboardInventoryResponse  {
  success: boolean;
  message: string;
  data: DashboardInventoryStats;
};