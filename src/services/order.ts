import { CreateOrUpdateOrderType, Order, OrderListResponse, SingleOrderResponse } from "@/__types__/order"
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import axios from "@/config/axios"

// GET all orders
export const useGetOrders = () => {
    return useQuery<OrderListResponse>({
        queryKey: ['orders'],
        queryFn: async () => {
            try {
              const response = await axios.get<OrderListResponse>("order");
              return response.data;
            } catch (error) {
              throw new Error((error as Error).message);
            }
        },
    });
};

// GET single order
export const useGetOrderById = (id: string) => {
    return useQuery<Order>({
        queryKey: ["order", id],
        queryFn: async () => {
            try {
                const response = await axios.get<SingleOrderResponse>(`order/${id}`);
                return response.data.data;
            } catch (error) {
                throw new Error((error as Error).message);
            }
        },
        enabled: !!id,
    });
};

// CREATE order
export const useCreateOrder = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationKey: ["create-order"],
        mutationFn: async (data: CreateOrUpdateOrderType) => {
            try {
                const response = await axios.post<Order>("order/create", data)
                return response.data;
            } catch (error) {
                throw new Error((error as Error).message);
            }
        }, 
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["orders"] });
        },
    });
};

// UPDATE order
export const useUpdateOrder = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationKey: ["update-order"],
        mutationFn: async ({id, data}: { id: string; data: Partial<CreateOrUpdateOrderType>}) => {
            try {
                const response = await axios.put<Order>(`order/${id}/status`, data);
                return response.data;
            } catch (error) {
                throw new Error((error as Error).message);
            }
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["orders"] });
        },
    });
};

// DELETE order
export const useDeleteOrder = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationKey: ["delete-order"],
        mutationFn: async (id: string) => {
            try {
                await axios.delete(`order/${id}/delete`);
            } catch (error) {
                throw new Error((error as Error).message)
            }
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['orders'] });
        },
    });
};