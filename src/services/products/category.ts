import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import axios from "@/config/axios";
import { Category, CategoryType } from "@/__types__/category";

// GET all categories
export const useGetCategories = ({
  page,
  perPage,
  search,
}: {
  page?: number;
  perPage?: number;
  search?: string;
} = {}) => {
  return useQuery({
    queryKey: ["categories"],
    refetchOnMount: true,
    refetchOnWindowFocus: false,
    staleTime: 0,
    queryFn: async () => {
      try {
        const response = await axios.get<{
          status: number;
          success: boolean;
          message: string;
          data: CategoryType;
        }>(
          `category?page=${page || 1}&perPage=${perPage || 10}&search=${search || ""}`,
        );
        return response.data.data;
      } catch (error) {
        throw new Error((error as Error).message);
      }
    },
  });
};

// GET a single category
export const useGetCategoryById = (id: string) => {
  return useQuery({
    queryKey: ["category", id],
    queryFn: async () => {
      try {
        const response = await axios.get<{
          status: number;
          success: boolean;
          message: string;
          data: Category;
        }>(`category/${id}`);

        return response.data.data;
      } catch (error) {
        throw new Error((error as Error).message);
      }
    },
    enabled: !!id,
  });
};

// CREATE a category
export const useCreateCategory = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ["create-category"],
    mutationFn: async (data: { name: string; description: string }) => {
      try {
        const response = await axios.post("category/add", data);
        return response.data;
      } catch (error) {
        throw new Error((error as Error).message);
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["categories"] });
    },
  });
};

export const useUpdateCategory = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ["update-category"],
    mutationFn: async ({
      id,
      data,
    }: {
      id: string;
      data: { name: string; description: string };
    }) => {
      try {
        const response = await axios.put(`/category/${id}`, data);
        return response.data;
      } catch (error) {
        throw new Error((error as Error).message);
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["categories"] });
    },
  });
};

// DELETE a category
export const useDeleteCategory = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationKey: ["delete-category"],
    mutationFn: async (id: string) => {
      try {
        await axios.delete(`/category/${id}`);
      } catch (error) {
        throw new Error((error as Error).message);
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["categories"] });
    },
  });
};
