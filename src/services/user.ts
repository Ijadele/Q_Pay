import { ApiResponse, UpdateProfilePayload, userProfile } from "@/__types__/user";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import axios from "@/config/axios";

export const useGetProfile = () => {
    return useQuery({
        queryKey: ["profile"],
        queryFn: async (): Promise<userProfile> => {
            const {data} = await axios.get<ApiResponse<userProfile>>("user/portfolio");
            return data.data;
        }
    });
}

// put user profile
export const useUpdateProfile = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationKey: ["updateProfile"],
        mutationFn: async (payload: FormData) => {
            const {data} = await axios.patch("user/profile", payload, {headers: {"Content-Type": "multipart/form-data", "Accept": "*/*", "Origin": "http://localhost:3000"}});
            return data.data;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ["profile"]
            });
        }
    });
}