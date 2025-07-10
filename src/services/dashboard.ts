import { AnalyticResponse, DashboardInventoryResponse, DashboardResponse, DashboardSummaryResponse } from "@/__types__/dashboard";
import { useQuery } from "@tanstack/react-query";
import axios from "@/config/axios";

// =======================
export const useGetDashboardStats = () => {
  return useQuery<DashboardResponse>({
    queryKey: ["dashboard"],
    queryFn: async () => {
      const response = await axios.get<DashboardResponse>("dashboard/sales-purchase-chart");
      return response.data;
    },
  });
};

// =======================
export const useGetAnalyticsStats = () => {
  return useQuery<AnalyticResponse>({
    queryKey: ["analytics-stats"],
    queryFn: async () => {
      const response = await axios.get<AnalyticResponse>("dashboard/profit-revenue-chart");
      return response.data;
    },
  });
};

// =======================
export const useGetDashboardSummary = () => {
  return useQuery<DashboardSummaryResponse>({
    queryKey: ["dashboard-summary"],
    queryFn: async () => {
      const res = await axios.get<DashboardSummaryResponse>("dashboard/sales-overview");
      return res.data;
    },
  });
};

// =======================
export const useGetDashboardInventory = () => {
  return useQuery<DashboardInventoryResponse>({
    queryKey: ["dashboard-inventory"],
    queryFn: async () => {
      const res = await axios.get<DashboardInventoryResponse>("dashboard/product-summary");
      return res.data;
    },
  });
};