import { CreateOrUpdateProductType, ProductListResponse, ProductType, SingleProductResponse } from "@/__types__/products"
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import axios from "@/config/axios"

// GET all products
export const useGetProducts = () => {
    return useQuery<ProductListResponse>({
        queryKey: ["products"],
        queryFn: async () => {
            try {
              const response = await axios.get<ProductListResponse>("product");
              return response.data;
            } catch (error) {
              throw new Error((error as Error).message);
            }  
        },
    });
};

// GET single product by ID
export const useGetProductById = (id: string) => {
    return useQuery({
        queryKey: ["product", id],
        queryFn: async () => {
            try {
                const response = await axios.get<SingleProductResponse>(`product/:${id}`);
                return response.data.data;
            } catch (error) {
                throw new Error((error as Error).message);
            }
        },
        enabled: !!id,
    })
}

// CREATE product
export const useCreateProduct = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationKey: ["create-product"],
        mutationFn: async (data: CreateOrUpdateProductType) => {
            try {
                const response = await axios.post<ProductType>("product/add", data);
                return response.data;
            } catch (error) {
                throw new Error((error as Error).message);
              }
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["products"]})
        },
    });
};

// UPDATE product
export const useUpdateProduct = () => {
    const queryClient = useQueryClient();
  
    return useMutation({
      mutationKey: ["update-product"],
      mutationFn: async ({
        id,
        data,
      }: {
        id: string;
        data: Partial<CreateOrUpdateProductType>;
      }) => {
        const response = await axios.put<ProductType>(`product/:${id}/update`, data);
        return response.data;
      },
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: ["products"] });
      },
    });
  };

//   DELETE a product
export const useDeleteProduct = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationKey: ["delete-product"],
        mutationFn: async (id: string) => {
            try{
                await axios.delete(`product/:${id}/delete`);
            } catch (error) {
                throw new Error((error as Error).message);
            }  
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["products"] });
        },
    });
};