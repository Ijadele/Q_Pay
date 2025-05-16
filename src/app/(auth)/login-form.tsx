"use client";
import Link from "next/link";
import React, { useState } from "react";
import { z } from "zod";
import { SubmitHandler, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { Input } from "@/components/ui/input";
import { useLogin } from "@/services/auth";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import { Eye, EyeOff, Loader2 } from "lucide-react";
import GoogleAuth from "@/components/auth/google-auth";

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
    formState: { errors, isSubmitting },
  } = useForm<LoginType>({
    resolver: zodResolver(LoginSchema),
  });
  const [showPassword, setShowPassword] = useState(false);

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
    <section className="mx-auto w-full max-w-xl pb-4 font-['Poppins'] md:px-12">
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
            placeholder="email@example.com"
            className="placeholder:text-[#3C3C434A]"
            {...register("email")}
          />
          {errors.email && (
            <p className="text-sm text-red-500">{errors.email.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <label
            htmlFor="password"
            className="block text-sm font-medium text-[#424242]"
          >
            Password
          </label>
          <div className="relative">
            <Input
              type={showPassword ? "text" : "password"}
              id="password"
              {...register("password")}
              className="placeholder:text-[#3C3C434A]"
              placeholder="••••••••"
            />
            <button
              type="button"
              className="absolute top-1/2 right-3 -translate-y-1/2 text-gray-500"
              onClick={() => setShowPassword((prev) => !prev)}
            >
              {showPassword ? <Eye size={15} /> : <EyeOff size={15} />}
            </button>
          </div>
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
          className={`w-full cursor-pointer py-5`}
          disabled={isSubmitting}
        >
          {isSubmitting ? <Loader2 className="animate-spin" /> : "Login"}
        </Button>
      </form>

      {/* OR Divider */}
      <div className="relative my-6 flex items-center justify-center">
        <div className="w-1/8 border-t border-gray-400"></div>
        <span className="bg-white px-2 text-sm text-gray-500">or</span>
        <div className="w-1/8 border-t border-gray-400"></div>
      </div>

      <GoogleAuth />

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
