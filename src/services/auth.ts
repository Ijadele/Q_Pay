import { useMutation } from "@tanstack/react-query";

export const useLogin = () => {
  return useMutation({
    mutationKey: ["login"],
    mutationFn: async (data: { email: string; password: string }) => {
      try {
        console.log(data);
      } catch (error) {
        throw new Error((error as Error).message);
      }
    },
  });
};
