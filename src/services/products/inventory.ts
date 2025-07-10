import {
  InventoryListResponse,
  InventoryType,
  SingleInventoryResponse,
} from "@/__types__/inventory";
import { useQuery } from "@tanstack/react-query";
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
