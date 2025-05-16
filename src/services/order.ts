import {
  CreateOrUpdateOrderType,
  Order,
  OrderListResponse,
  SingleOrderResponse,
} from "@/__types__/order";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import axios from "@/config/axios";

// Types for query params
type OrderQueryParams = {
  page: number;
  perPage: number;
  status: string;
  search: string;
  type?: string;
  date?: string;
};

// 🔍 GET all orders
export const useGetOrders = ({
  page,
  perPage,
  status,
  search,
  type,
  date,
}: OrderQueryParams) => {
  console.log({ page, perPage, status, search, type, date });
  return useQuery<OrderListResponse>({
    queryKey: ["orders", page, perPage, status, search, type, date],
    queryFn: async () => {
      const queryParams = new URLSearchParams({
        page: page.toString(),
        perPage: perPage.toString(),
        status,
        search,
        ...(type ? { type } : {}),
        ...(date ? { date } : {}),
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
    mutationFn: async (data: CreateOrUpdateOrderType) => {
      const response = await axios.post<{ data: Order }>("order/create", data);
      return response.data.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["orders"] });
    },
  });
};

// ✏️ UPDATE order
export const useUpdateOrder = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ["update-order"],
    mutationFn: async ({
      id,
      data,
    }: {
      id: string;
      data: Partial<CreateOrUpdateOrderType>;
    }) => {
      const response = await axios.put<{ data: Order }>(
        `order/${id}/status`,
        data,
      );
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
    mutationFn: async ({ id, status }: { id: string; status: string }) => {
      const response = await axios.put<{ data: Order }>(`order/${id}/status`, {
        status,
      });
      return response.data.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["orders"] });
    },
  });
};

// ❌ DELETE order
export const useDeleteOrder = (params: Pick<OrderQueryParams, "page">) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ["delete-order"],
    mutationFn: async (id: string) => {
      await axios.delete(`order/${id}/delete`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["orders", params.page] });
    },
  });
};
