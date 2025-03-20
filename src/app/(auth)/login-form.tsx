"use client";
import Link from "next/link";
import React from "react";
import { FcGoogle } from "react-icons/fc";
import { z } from "zod";
import { SubmitHandler, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { Input } from "@/components/ui/input";

const LoginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
});

type LoginType = z.infer<typeof LoginSchema>;

const LoginForm = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginType>({
    resolver: zodResolver(LoginSchema),
  });

  const onSubmit: SubmitHandler<LoginType> = (data) => {
    try {
      console.log(data);
      toast.success("Login successful");
    } catch (error) {
      toast.error((error as Error).message);
    }
  };

  return (
    <article>
      <section className="w-full max-w-3xl p-12 pt-0 md:w-1/2 lg:px-18 lg:pr-30">
        <h1 className="mb-4 text-center text-3xl font-bold text-[#222222]">
          Welcome back
        </h1>
        <p className="mb-8 text-center text-sm text-[#9E9E9E]">
          Welcome back! component variant main layer. Pixel strikethrough style
          text variant edit italic scale.
        </p>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <div className="font-['Rubik']">
            <label
              htmlFor="email"
              className="block text-sm font-medium text-[#424242]"
            >
              Email
            </label>
            <Input
              type="email"
              id="email"
              className="mt-2 w-full rounded-md border border-[#BDBDBD] p-3 focus:ring-2 focus:ring-green-600 focus:outline-none"
              placeholder="example@example.com"
              {...register("email")}
            />
            {errors.email && (
              <p className="text-sm text-red-500">{errors.email.message}</p>
            )}
          </div>

          <div className="font-['Rubik']">
            <label
              htmlFor="password"
              className="block text-sm font-medium text-[#424242]"
            >
              Password
            </label>
            <Input
              type="password"
              id="password"
              className="mt-2 w-full rounded-md border border-[#BDBDBD] p-3 focus:ring-2 focus:ring-green-600 focus:outline-none"
              {...register("password")}
            />
            {errors.password && (
              <p className="text-sm text-red-500">{errors.password.message}</p>
            )}
          </div>

          <Link className="flex justify-end text-sm text-[#000501]" href="#">
            Forgot Password?
          </Link>

          <button
            type="submit"
            className="w-full rounded-lg bg-[#093824] py-3 font-['Rubik'] text-white shadow-md transition duration-200 hover:bg-[#06291B]"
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

        <button className="flex w-full items-center justify-center rounded-lg border border-[#BDBDBD] px-4 py-2 text-gray-500 transition hover:text-white">
          <FcGoogle className="mr-2 text-2xl" />
          <span className="text-sm font-medium text-[#424242]">
            Log In with Google
          </span>
        </button>

        <p className="mt-6 text-center text-sm text-gray-600">
          Don&apos;t have an account?{" "}
          <Link
            href="/register"
            className="font-extrabold text-neutral-900 underline hover:underline"
          >
            Sign up for free
          </Link>
        </p>
      </section>
    </article>
  );
};

export default LoginForm;
