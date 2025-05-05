import {
  ForgotPasswordResponseType,
  ForgetPasswordType,
  LoginResponseType,
  RegisterType,
  ResetPasswordResponseType,
  ResetPasswordType,
  SignupResponseType,
} from "@/__types__";
import { removeCookie, setCookie } from "@/lib/encryption";
import { useMutation } from "@tanstack/react-query";
import axios from "@/config/axios";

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
        setCookie("businessInfo", JSON.stringify(response.data.data.user));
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
        await axios.post<SignupResponseType>("auth/sign-up", data);
        return;
      } catch (error) {
        throw new Error((error as Error).message);
      }
    },
  });
};

export const useForgotPassword = () => {
  return useMutation({
    mutationKey: ["forgot-password"],
    mutationFn: async (data: ForgetPasswordType) => {
      try {
        const response = await axios.post<ForgotPasswordResponseType>(
          "auth/forgot-password",
          data,
        );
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
    mutationFn: async (data: ResetPasswordType & { token: string }) => {
      try {
        const response = await axios.post<ResetPasswordResponseType>(
          "auth/forgot-password",
          data,
        );
        setCookie("token", response.data.data?.token || "");
        setCookie("businessInfo", JSON.stringify(response.data.data));
        return response.data;
      } catch (error) {
        throw new Error((error as Error).message);
      }
    },
  });
};

export const useLogout = () => {
  return useMutation({
    mutationKey: ["logout"],
    mutationFn: async () => {
      try {
        removeCookie("token");
        removeCookie("businessInfo");
      } catch (error) {
        throw new Error((error as Error).message);
      }
    },
  });
};

export const useGoogleSignin = () => {
  return useMutation({
    mutationKey: ["googleSignIn"],
    mutationFn: async () => {
      try {
        const response = await axios.get("auth/google-sign-in");
        return response.data;
      } catch (error) {
        throw new Error((error as Error).message);
      }
    },
  });
};
