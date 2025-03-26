"use client";
import Link from "next/link";
import React, { useState, useEffect } from "react";
import { FcGoogle } from "react-icons/fc";
import { isValid, z } from "zod";
import { SubmitHandler, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { Input } from "@/components/ui/input";
import { useLogin } from "@/services/auth";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import { Eye, EyeOff } from "lucide-react";

const LoginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
});

type LoginType = z.infer<typeof LoginSchema>;

const LoginForm = () => {
  const { mutateAsync: login } = useLogin();
  const router = useRouter();
  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
    setValue,
    watch,
  } = useForm<LoginType>({
    resolver: zodResolver(LoginSchema),
  });

  const [errorMessage, setErrorMessage] = useState("");
  const [showPassword, setShowPassword] = useState(true);
  const [isTyping, setIsTyping] = useState(false);
  const emailValue = watch("email");
  const passwordValue = watch("password");


  const onSubmit: SubmitHandler<LoginType> = async (data) => {
    if (!data.email || !data.password) {
      setErrorMessage("Invalid email or password");
      toast.error("Invalid email or password");
      return;
    }    

    try {
      await login(data);
      toast.success("Login successful");
      router.push("/onboarding");
    } catch (error) {
      toast.error((error as Error).message);
    }
  };

  return (
    <section className="font-['albert sans'] w-full max-w-3xl px-12 pt-0 pb-4 md:w-1/2 lg:px-18 lg:pr-30">
      <h1 className="mb-4 text-center text-2xl font-bold text-[#222222]">
        Welcome back
      </h1>
      <p className="mb-6 text-center text-sm text-[#9E9E9E]">
        Welcome back! Please enter your credentials to continue.
      </p>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <div className="space-y-2">
          <label htmlFor="email" className="block text-sm font-medium text-[#424242]">
            Email
          </label>
          <Input
            type="email"
            id="email"
            placeholder="email@gmail.com"
            className="text-[#3C3C434A]"
            {...register("email")}
          />
          {errors.email && <p className="text-sm text-red-500">{errors.email.message}</p>}
        </div>

        <div className="relative">
          <label htmlFor="password" className="block text-sm font-medium text-[#424242]">
            Password
          </label>
          <Input
            type={showPassword ? "text" : "password"}
            id="password"
            {...register("password", {
              onChange: () => {
                if (!isTyping) {
                  setIsTyping(true);
                  setShowPassword(false); // Hide password when typing starts
                }
              },
            })}
            className="mt-2 w-full rounded-md text-sm lg:text-md border border-[#BDBDBD] p-3 text-[#000501] placeholder:text-[#3C3C434A] focus:ring-1 focus:ring-[#BDBDBD] focus:outline-none"
            placeholder="••••••••"
          />
          <button
            type="button"
            className="absolute right-3 top-10 text-gray-500"
            onClick={() => setShowPassword((prev) => !prev)}
          >
            {showPassword ? <Eye size={15} /> : <EyeOff size={15} />}
          </button>
          {errors.password && <p className="text-sm text-red-500">{errors.password.message}</p>}
        </div>

        <Link className="flex justify-end text-sm text-[#000501]" href="#">
          Forgot Password?
        </Link>

        <button
          type="submit"
          className={`w-full rounded-lg py-3 shadow-md transition duration-200 ${
            isValid ? "bg-[#FF6D00] text-white" : "bg-[#E9C7AE] text-[#000501]"
          }`}
          disabled={!isValid}
        >
          Log In
        </button>
      </form>

      {/* OR Divider */}
      <div className="relative my-6 flex items-center justify-center">
        <div className="w-1/8 border-t border-gray-400"></div>
        <span className="bg-white px-2 text-sm text-gray-500">or</span>
        <div className="w-1/8 border-t border-gray-400"></div>
      </div>

      <Button className="flex w-full items-center justify-center rounded-lg border border-[#BDBDBD] px-4 py-2 text-gray-500 transition hover:text-white">
        <FcGoogle className="mr-2 text-2xl" />
        <span className="text-sm font-medium text-[#424242]">
          Log In with Google
        </span>
      </Button>

      <p className="mt-4 text-center text-sm text-gray-600">
        Don&apos;t have an account?{" "}
        <Link href="/register" className="font-extrabold text-neutral-900 underline hover:underline">
          Sign up for free
        </Link>
      </p>
    </section>
  );
};

export default LoginForm;
