"use client";
import Link from "next/link";
import React, { useState } from "react";
import { FcGoogle } from "react-icons/fc";
import { z } from "zod";
import { SubmitHandler, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { Input } from "@/components/ui/input";
import { useLogin } from "@/services/auth";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import { Eye, EyeOff } from "lucide-react";

const LoginSchema = z.object({
  email: z.string().email({ message: "Email not valid" }),
  password: z.string().min(1, { message: "Password is required" }),
});

type LoginType = z.infer<typeof LoginSchema>;

const LoginForm = () => {
  const { mutateAsync: login } = useLogin();
  const router = useRouter();
  const {
    register,
    handleSubmit,
    formState: { errors, isDirty, isSubmitting },
  } = useForm<LoginType>({
    resolver: zodResolver(LoginSchema),
  });
  const [showPassword, setShowPassword] = useState(true);

  const onSubmit: SubmitHandler<LoginType> = async (data) => {
    try {
      await login(data);
      toast.success("Login successful");
      router.push("/dashboard");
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
          <label
            htmlFor="email"
            className="block text-sm font-medium text-[#424242]"
          >
            Email
          </label>
          <Input
            type="email"
            id="email"
            placeholder="email@gmail.com"
            className="placeholder:text-[#3C3C434A]"
            {...register("email")}
          />
          {errors.email && (
            <p className="text-sm text-red-500">{errors.email.message}</p>
          )}
        </div>

        <div className="relative">
          <label
            htmlFor="password"
            className="block text-sm font-medium text-[#424242]"
          >
            Password
          </label>
          <Input
            type={showPassword ? "text" : "password"}
            id="password"
            {...register("password")}
            className="lg:text-md mt-2 w-full rounded-md border border-gray-400 p-3 text-sm text-[#000501] placeholder:text-[#3C3C434A] focus:ring-1 focus:ring-[#BDBDBD] focus:outline-none"
            placeholder="••••••••"
          />
          <button
            type="button"
            className="absolute top-10 right-3 text-gray-500"
            onClick={() => setShowPassword((prev) => !prev)}
          >
            {showPassword ? <Eye size={15} /> : <EyeOff size={15} />}
          </button>
          {errors.password && (
            <p className="text-sm text-red-500">{errors.password.message}</p>
          )}
        </div>

        <Link
          className="flex justify-end text-sm text-[#000501]"
          href="/forget-password"
        >
          Forgot Password?
        </Link>

        <Button
          className={`w-full cursor-pointer rounded-lg py-6 shadow-md transition duration-200 hover:bg-orange-500/80 disabled:cursor-not-allowed ${
            isDirty
              ? "bg-orange-300 text-[#000501]"
              : "bg-orange-500 text-white"
          }`}
          disabled={!isDirty || isSubmitting}
        >
          Log In
        </Button>
      </form>

      {/* OR Divider */}
      <div className="relative my-6 flex items-center justify-center">
        <div className="w-1/8 border-t border-gray-400"></div>
        <span className="bg-white px-2 text-sm text-gray-500">or</span>
        <div className="w-1/8 border-t border-gray-400"></div>
      </div>

      <Button className="flex w-full items-center justify-center rounded-lg border border-[#BDBDBD] bg-white px-4 py-2 text-gray-500 transition hover:text-white">
        <FcGoogle className="mr-2 text-2xl" />
        <span className="text-sm font-medium text-[#424242]">
          Log In with Google
        </span>
      </Button>

      <p className="mt-4 text-center text-sm text-gray-600">
        Don&apos;t have an account?{" "}
        <Link
          href="/register"
          className="font-extrabold text-neutral-900 underline hover:underline"
        >
          Sign up for free
        </Link>
      </p>
    </section>
  );
};

export default LoginForm;
