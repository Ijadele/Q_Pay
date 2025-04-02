import { useMutation } from "@tanstack/react-query";
import axios from "axios";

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

export const useRegister = () => {
  return useMutation({
    mutationKey: ["register"],
    mutationFn: async (data: {
      businessName: string;
      businessEmail: string;
      phone: string;
      password: string;
      confirmPassword: string;
    }) => {
      try {
        console.log(data);
      } catch (error) {
        throw new Error((error as Error).message);
      }
    },
  });
};

export const useForgotPassword = () => {
  return useMutation({
    mutationKey: ["forgot-password"],
    mutationFn: async (data: { email: string }) => {
      try {
        const response = await axios.post("auth/forgot-password", data)
        return response.data
      } catch (error) {
        throw new Error((error as Error).message);
      }
  },
  });
};

export const useResetPassword = () => {
  return useMutation({
    mutationKey: ["reset-password"],
    mutationFn: async (data: { 
      password: string; 
      confirmPassword: string; 
    }) => {
      try {
        console.log(data);
      } catch (error) {
        throw new Error((error as Error).message);
      }
    },
  });
};