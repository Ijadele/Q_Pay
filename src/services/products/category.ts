import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import axios from "@/config/axios"
import { CategoryListResponse, CategoryResponse, CategoryType, CreateOrUpdateCategoryType } from "@/__types__/category"

// GET all categories 
export const useGetCategories = () => {
    return useQuery({
        queryKey: ["categories"],
        queryFn: async () => {
            try {
                const response = await axios.get<CategoryListResponse>("category/");
                return response.data.data.categories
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
                const response = await axios.get<CategoryResponse>(`category/:${id}`)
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
        mutationFn: async (data: CreateOrUpdateCategoryType) => {
            try {
                const response = await axios.post<CategoryType>("category/add", data);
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

// UPDATE a category
export const useUpdateCategory = () => {
    const queryClient = useQueryClient();
  
    return useMutation({
      mutationKey: ["update-category"],
      mutationFn: async ({
        id,
        data,
      }: {
        id: string;
        data: Partial<CreateOrUpdateCategoryType>;
      }) => {
        try {
          const response = await axios.put<CategoryType>(`/category/:${id}`, data);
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
          await axios.delete(`/category/:${id}`);
        } catch (error) {
          throw new Error((error as Error).message);
        }
      },
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: ["categories"] });
      },
    });
  };