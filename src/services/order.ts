import {
  CreateOrderType,
  Order,
  OrderDashboardStats,
  OrderDashboardStatsResponse,
  OrderListResponse,
  SingleOrderResponse,
  UpdateOrderStatusType,
} from "@/__types__/order";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import axios from "@/config/axios";

// Types for query params
type OrderQueryParams = {
  page: number;
  perPage: number;
  status: string;
  search: string;
  categoryIds: string;
  startDate: string;
  endDate: string;
};

// 🔍 GET all orders
export const useGetOrders = ({
  page,
  perPage,
  status,
  search,
  categoryIds,
  startDate,
  endDate,
}: OrderQueryParams) => {
  console.log({ page, perPage, status, search, categoryIds, startDate, endDate });
  return useQuery<OrderListResponse>({
    queryKey: [
      "orders",
      page,
      perPage,
      status,
      search,
      categoryIds,
      startDate,
      endDate,
    ],
    queryFn: async () => {
      const queryParams = new URLSearchParams({
        page: page.toString(),
        perPage: perPage.toString(),
        status,
        search,
        startDate,
        endDate,
        categoryIds,
      });
      const response = await axios.get<OrderListResponse>(
        `order?${queryParams.toString()}`,
      );
      return response.data;
    },
  });
};

// 🔍 GET single order by ID
export const useGetOrderById = (id: string) => {
  return useQuery<Order>({
    queryKey: ["order", id],
    queryFn: async () => {
      const response = await axios.get<SingleOrderResponse>(`order/${id}`);
      return response.data.data;
    },
    enabled: !!id,
  });
};

// ➕ CREATE order
export const useCreateOrder = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ["create-order"],
    mutationFn: async (data: CreateOrderType) => {
      const response = await axios.post<{ data: Order }>("order/create", data);
      return response.data.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["orders"] });
    },
  });
};

// UPDATE order status
export const useUpdateOrderStatus = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationKey: ["update-order-status"],
    mutationFn: async ({ id, status }: UpdateOrderStatusType) => {
      const response = await axios.put<{ data: Order }>(`order/${id}/status`, {
        status,
      });
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["orders"] });
      queryClient.invalidateQueries({ queryKey: ["order-dashboard-stats"] });
    },
  });
};

// ❌ DELETE order
export const useDeleteOrder = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ["delete-order"],
    mutationFn: async (id: string) => {
      await axios.delete(`order/${id}/delete`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["orders"] });
      queryClient.invalidateQueries({ queryKey: ["order-dashboard-stats"] });
    },
  });
};

// 📊 GET dashboard stats
export const useGetOrderDashboardStats = (params?: { startDate?: string; endDate?: string }) => {
  return useQuery<OrderDashboardStats>({
    queryKey: ["order-dashboard-stats", params],
    queryFn: async () => {
      const response = await axios.get<OrderDashboardStatsResponse>(
        "order/dashboard-stats",
        { params }
      );
      return response.data.data;
    },
  });
};
