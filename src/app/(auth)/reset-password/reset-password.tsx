"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { SubmitHandler, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Eye, EyeOff } from "lucide-react";
import { useResetPassword } from "@/services/auth"; // Replace with actual service
import { z } from "zod";
import Link from "next/link";

// Validation schema
const ResetPasswordSchema = z
  .object({
    password: z.string().min(8, "Password must be at least 8 characters"),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

type ResetPasswordType = z.infer<typeof ResetPasswordSchema>;

const ResetPassword = () => {
  const { mutateAsync: resetPassword } = useResetPassword(); // Replace with actual API call
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ResetPasswordType>({
    resolver: zodResolver(ResetPasswordSchema),
    mode: "onChange",
  });

  const router = useRouter();
  const searchParams = useSearchParams();
  const token = searchParams.get("token");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  useEffect(() => {
    if (!token) {
      toast.error("Invalid or missing token.");
    }
  }, [token]);

  const onSubmit: SubmitHandler<ResetPasswordType> = async (data) => {
    if (!token) {
      toast.error("Invalid or expired reset token.");
      return;
    }

    try {
      await resetPassword({ ...data, token });
      toast.success("Password reset successful");
      router.push("/"); // Redirect to login page
    } catch (error) {
      toast.error((error as Error).message);
    }
  };

  return (
      <section className="font-['albert sans'] w-full max-w-3xl px-12 pt-0 pb-4 md:w-1/2 lg:px-18 lg:pr-30">
      <h1 className="mb-4 text-center text-2xl font-bold text-[#222222]">
        Reset Your Password
      </h1>
      <p className="mb-8 text-center text-sm text-zinc-500">
        Type in your new password to log in to your account
      </p>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          {/* Password Field */}
          <div className="relative">
            <label htmlFor="password" className="block text-sm font-medium text-gray-700">
              Password
            </label>
            <Input
              type={showPassword ? "text" : "password"}
              id="password"
              {...register("password")}
              className="mt-2 w-full rounded-md border border-gray-300 p-3 text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
              placeholder="Enter new password"
            />
            <button
              type="button"
              className="absolute top-10 right-3 text-gray-500"
              onClick={() => setShowPassword((prev) => !prev)}
            >
              {showPassword ? <Eye size={18} /> : <EyeOff size={18} />}
            </button>
            {errors.password && <p className="text-sm text-red-500">{errors.password.message}</p>}
          </div>

          {/* Confirm Password Field */}
          <div className="relative">
            <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-700">
              Confirm Password
            </label>
            <Input
              type={showConfirmPassword ? "text" : "password"}
              id="confirmPassword"
              {...register("confirmPassword")}
              className="mt-2 w-full rounded-md border border-gray-300 p-3 text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
              placeholder="Confirm new password"
            />
            <button
              type="button"
              className="absolute top-10 right-3 text-gray-500"
              onClick={() => setShowConfirmPassword((prev) => !prev)}
            >
              {showConfirmPassword ? <Eye size={18} /> : <EyeOff size={18} />}
            </button>
            {errors.confirmPassword && <p className="text-sm text-red-500">{errors.confirmPassword.message}</p>}
          </div>

          <div className="flex mt-12 justify-end text-sm">
          <Button className="bg-orange-200 w-1/2 text-gray-600" disabled={isSubmitting}>
            {isSubmitting ? "Resetting..." : "Next"}
          </Button>
        </div>
        </form>
        
        <div className="mt-26">
          <Button className='bg-orange-500 text-white w-full' asChild>
              <Link href="/">Back to Login</Link>
          </Button>
        </div>
      </section>
    
  );
};

export default ResetPassword;