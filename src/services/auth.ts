import { useMutation } from "@tanstack/react-query";
import axios from "@/config/axios";
import { setCookie } from "@/lib/encryption";
import {
  LoginResponseType,
  RegisterType,
  SignupResponseType,
} from "@/__types__";

export const useLogin = () => {
  return useMutation({
    mutationKey: ["login"],
    mutationFn: async (data: { email: string; password: string }) => {
      try {
        const response = await axios.post<LoginResponseType>(
          "auth/sign-in",
          data,
        );
        setCookie("token", response.data.data.token);
        setCookie("businessInfo", JSON.stringify(response.data.data));
      } catch (error) {
        throw new Error((error as Error).message);
      }
    },
  });
};

export const useRegister = () => {
  return useMutation({
    mutationKey: ["register"],
    mutationFn: async (data: RegisterType) => {
      try {
        const response = await axios.post<SignupResponseType>(
          "auth/sign-up",
          data,
        );
        setCookie("token", response.data.token);
        setCookie("businessInfo", JSON.stringify(response.data.data));
        return response.data;
      } catch (error) {
        throw new Error((error as Error).message);
      }
    },
  });
};

export const useResetPassword = () => {
  return useMutation({
    mutationKey: ["reset-password"],
    mutationFn: async (data: { password: string; confirmPassword: string }) => {
      try {
        console.log(data);
      } catch (error) {
        throw new Error((error as Error).message);
      }
    },
  });
};
