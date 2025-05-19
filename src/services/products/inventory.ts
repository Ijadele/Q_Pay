import {
  CreateOrUpdateInventoryType,
  InventoryListResponse,
  InventoryType,
  SingleInventoryResponse,
} from "@/__types__/inventory";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "@/config/axios";

// GET all inventories
export const useGetInventories = ({
  page = 1,
  perPage = 10,
  // search = "",
}: {
  page?: number;
  perPage?: number;
  search?: string;
} = {}) => {
  return useQuery<InventoryListResponse>({
    queryKey: ["inventories"],
    refetchOnMount: true,
    refetchOnWindowFocus: false,
    staleTime: 0,
    queryFn: async () => {
      try {
        const response = await axios.get<InventoryListResponse>(
          `inventory?page=${page}&perPage=${perPage}`,
        );
        return response.data;
      } catch (error) {
        throw new Error((error as Error).message);
      }
    },
  });
};

// GET single inventory
export const useGetInventoryById = (id: string) => {
  return useQuery<InventoryType>({
    queryKey: ["inventory", id],
    queryFn: async () => {
      const response = await axios.get<SingleInventoryResponse>(
        `inventory/${id}`,
      );
      return response.data.data;
    },
    enabled: !!id,
  });
};

// CREATE inventory
export const useCreateInventory = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ["create-inventory"],
    mutationFn: async (data: CreateOrUpdateInventoryType) => {
      const response = await axios.post<InventoryType>("inventory/add", data);
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["inventories"] });
    },
  });
};

// UPDATE inventory
export const useUpdateInventory = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ["update-inventory"],
    mutationFn: async ({
      id,
      data,
    }: {
      id: string;
      data: Partial<CreateOrUpdateInventoryType>;
    }) => {
      const response = await axios.put<InventoryType>(
        `inventory/${id}/update`,
        data,
      );
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["inventories"] });
    },
  });
};

// DELETE inventory
export const useDeleteInventory = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ["delete-inventory"],
    mutationFn: async (id: string) => {
      await axios.delete(`inventory/${id}/delete`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["inventories"] });
    },
  });
};
