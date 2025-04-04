"use client";

import { useState } from "react";
import Link from "next/link";
import { FcGoogle } from "react-icons/fc";
import { z } from "zod";
import { Controller, SubmitHandler, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import PhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/style.css";
import { useRegister } from "@/services/auth";
import { Eye, EyeOff } from "lucide-react";
import { SuccessModal } from "@/components/auth/success-modal";
import { RegisterType } from "@/__types__";

const RegisterSchema = z
  .object({
    businessName: z.string().min(2, "Business name is required"),
    businessEmail: z.string().email("Invalid email address"),
    phone: z.string().min(10, "Invalid phone number"),
    password: z.string().min(8, "Password must be at least 8 characters"),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

type RegisterFormType = z.infer<typeof RegisterSchema>;

const RegisterForm = () => {
  const { mutateAsync: registerUser } = useRegister();
  const [open, setOpen] = useState(false);

  const {
    register,
    handleSubmit,
    control,
    formState: { errors, isDirty, isSubmitting },
  } = useForm<RegisterFormType>({
    resolver: zodResolver(RegisterSchema),
    mode: "onChange",
  });

  const [showPassword, setShowPassword] = useState(true);
  const [showConfirmPassword, setShowConfirmPassword] = useState(true);

  const onSubmit: SubmitHandler<RegisterFormType> = async (data) => {
    try {
      const payload: RegisterType = {
        email: data.businessEmail,
        password: data.password,
        confirmPassword: data.confirmPassword,
        phone: data.phone,
        name: data.businessName,
      };
      await registerUser(payload);
      setOpen(true);
    } catch (error) {
      toast.error((error as Error).message);
    }
  };

  return (
    <section className="h-full w-full max-w-3xl overflow-y-auto pt-0 pb-4 font-['Poppins'] md:max-h-[calc(100vh-6rem)] md:w-1/2 lg:px-18 lg:pr-30">
      <SuccessModal modalState={open} />
      <h1 className="mb-4 text-center font-['Rubik'] text-3xl font-bold text-zinc-800">
        Create an Account
      </h1>
      <p className="mb-8 text-center text-sm text-zinc-500">
        Join us today and unlock a world of possibilities!
      </p>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <div>
          <label
            htmlFor="businessName"
            className="block text-sm font-medium text-[#424242]"
          >
            Business Name
          </label>
          <Input
            id="businessName"
            type="text"
            className="lg:text-md mt-2 w-full rounded-md border border-[#BDBDBD] p-3 text-sm text-[#000501] placeholder:text-[#3C3C434A] focus:ring-1 focus:ring-[#BDBDBD] focus:outline-none"
            placeholder="Jums Ventures"
            {...register("businessName")}
          />
          {errors.businessName && (
            <p className="text-sm text-red-500">
              {errors.businessName.message}
            </p>
          )}
        </div>

        {/* Businees Email */}
        <div>
          <label
            htmlFor="businessEmail"
            className="block text-sm font-medium text-[#424242]"
          >
            Business Email
          </label>
          <Input
            id="businessEmail"
            type="email"
            className="lg:text-md mt-2 w-full rounded-md border border-[#BDBDBD] p-3 text-sm text-[#000501] placeholder:text-[#3C3C434A] focus:ring-1 focus:ring-[#BDBDBD] focus:outline-none"
            placeholder="email@gmail.com"
            {...register("businessEmail")}
          />
          {errors.businessEmail && (
            <p className="text-sm text-red-500">
              {errors.businessEmail.message}
            </p>
          )}
        </div>

        {/* Phone Number */}
        <div>
          <label
            htmlFor="phoneNumber"
            className="block text-sm font-medium text-[#424242]"
          >
            Phone Number
          </label>

          <Controller
            name="phone"
            control={control}
            rules={{ required: "Phone number is required" }}
            render={({ field: { onChange, value }, fieldState: { error } }) => (
              <div>
                <PhoneInput
                  inputProps={{
                    id: "phoneNumber",
                  }}
                  country={"ng"}
                  value={value}
                  onChange={(val) => {
                    onChange(val);
                  }}
                  inputClass="!w-full !mt-2 !p-3 !text-[#424242] !bg-white focus:!outline-none focus:!ring-1 focus:!ring-[#BDBDBD]"
                  buttonClass="!absolute !right-2 !top-6 !border-none !-translate-y-1/2 !bg-white !flex !items-center !flex-row-reverse"
                  containerClass="!w-full relative"
                  placeholder="+2349012345678"
                  disableDropdown={false}
                  disableCountryCode={true}
                />
                {error && (
                  <p className="mt-1 text-sm text-red-500">{error.message}</p>
                )}
              </div>
            )}
          />
          {errors.phone && (
            <p className="text-sm text-red-500">{errors.phone.message}</p>
          )}
        </div>

        {/* Password Field */}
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
            className="lg:text-md mt-2 w-full rounded-md border border-[#BDBDBD] p-3 text-sm text-[#000501] placeholder:text-[#3C3C434A] focus:ring-1 focus:ring-[#BDBDBD] focus:outline-none"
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

        {/* Confirm Password */}
        <div className="relative">
          <label
            htmlFor="confirmPassword"
            className="block text-sm font-medium text-[#424242]"
          >
            Confirm Password
          </label>
          <Input
            type={showConfirmPassword ? "text" : "password"}
            id="confirmPassword"
            {...register("confirmPassword")}
            className="lg:text-md mt-2 w-full rounded-md border border-[#BDBDBD] p-3 text-sm text-[#000501] placeholder:text-[#3C3C434A] focus:ring-1 focus:ring-[#BDBDBD] focus:outline-none"
            placeholder="••••••••"
          />
          <button
            type="button"
            className="absolute top-10 right-3 text-gray-500"
            onClick={() => setShowConfirmPassword((prev) => !prev)}
          >
            {showConfirmPassword ? <Eye size={15} /> : <EyeOff size={15} />}
          </button>
          {errors.confirmPassword && (
            <p className="text-sm text-red-500">
              {errors.confirmPassword.message}
            </p>
          )}
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className={`w-full rounded-lg py-3 shadow-md transition duration-200 ${
            isDirty ? "bg-[#E9C7AE] text-[#000501]" : "bg-[#FF6D00] text-white"
          } ${isSubmitting ? "cursor-not-allowed opacity-50" : ""}`}
        >
          {isSubmitting ? "Signing In..." : "Sign In"}
        </button>
      </form>

      <div className="relative my-6 flex items-center justify-center">
        <div className="w-1/8 border-t border-zinc-400"></div>
        <span className="bg-white px-2 text-sm text-zinc-400">or</span>
        <div className="w-1/8 border-t border-zinc-400"></div>
      </div>

      <Button className="flex w-full items-center justify-center rounded-lg border border-[#BDBDBD] bg-white px-4 py-2 text-gray-500 transition hover:text-white">
        <FcGoogle className="text-2xl" />
        <span className="text-sm font-medium text-[#424242]">
          Log in with Google
        </span>
      </Button>

      <p className="font-['albert sans'] mt-4 text-center text-sm text-[#424242]">
        Already have an account?{" "}
        <Link
          href="/"
          className="font-bold text-[#424242] underline hover:underline"
        >
          Login here
        </Link>
      </p>
    </section>
  );
};

export default RegisterForm;
