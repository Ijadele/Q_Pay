"use client";

import { useState } from "react";
import Link from "next/link";
import { FcGoogle } from "react-icons/fc";
import { z } from "zod";
import { SubmitHandler, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import PhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/style.css";
import { useRegister } from "@/services/auth";
import { Eye, EyeOff } from "lucide-react";
import { useRouter } from "next/navigation";

const RegisterSchema = z.object({
  businessName: z.string().min(2, "Business name is required"),
  businessEmail: z.string().email("Invalid email address"),
  phone: z.string().min(10, "Invalid phone number"),
  password: z.string().min(8, "Password must be at least 8 characters"),
  confirmPassword: z.string(),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords do not match",
  path: ["confirmPassword"],
});

type RegisterType = z.infer<typeof RegisterSchema>;

const RegisterForm = () => {
  const { mutateAsync: registerUser } = useRegister();

  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
    setValue,
    watch,
  } = useForm<RegisterType>({
    resolver: zodResolver(RegisterSchema),
    mode: "onChange", // Enables validation while typing
  });

  const router = useRouter()
  const [phone, setPhone] = useState("");
  const [showPassword, setShowPassword] = useState(true);
  const [isTyping, setIsTyping] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(true);
  const [loading, setLoading] = useState(false)
  
  const onSubmit: SubmitHandler<RegisterType> = async (data) => {
    setLoading(true)
    try {
      await registerUser(data);
      toast.success("Registration successful");
      router.push("/"); // Redirect to the login page
      router.refresh(); // Refresh the page after redirection
    } catch (error) {
      toast.error((error as Error).message);
    } finally {
      setLoading(false)
    }
  };

  return (
    <section className="font-['Poppins'] w-full max-w-3xl px-12 pt-0 pb-4 md:w-1/2 lg:px-18 lg:pr-30">
      {/* Signup Form Section */}
      <h1 className="font-['Rubik'] mb-4 text-center text-3xl font-bold text-[#222222]">
        Create an Account
      </h1>
      <p className="mb-8 text-center text-sm text-[#9E9E9E]">
        Join us today and unlock a world of possibilities!
      </p>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        {/* Business name input field */}
        <div>
          <label htmlFor="businessName" className="block text-sm font-medium text-[#424242]">
            Business Name
          </label>
          <Input id="businessName" type="text"  className="mt-2 w-full text-sm lg:text-md rounded-md 
          border border-[#BDBDBD] p-3 text-[#000501] placeholder:text-[#3C3C434A] focus:ring-1 focus:ring-[#BDBDBD] focus:outline-none" placeholder="Jums Ventures" {...register("businessName")} />
          {errors.businessName && (
            <p className="text-sm text-red-500">{errors.businessName.message}</p>
          )}
        </div>

          {/* Businees Email */}
        <div>
          <label htmlFor="businessEmail" className="block text-sm font-medium text-[#424242]">
            Business Email
          </label>
          <Input id="businessEmail" type="email" className="mt-2 w-full rounded-md text-sm lg:text-md border border-[#BDBDBD] p-3 text-[#000501] placeholder:text-[#3C3C434A] focus:ring-1 focus:ring-[#BDBDBD] focus:outline-none" placeholder="email@gmail.com" {...register("businessEmail")} />
          {errors.businessEmail && (
            <p className="text-sm text-red-500">{errors.businessEmail.message}</p>
          )}
        </div>

        {/* Phone Number */}
        <div>
          <label htmlFor="phoneNumber" className="block text-sm font-medium text-[#424242]">
            Phone Number
          </label>
          <PhoneInput
              inputProps={{
                id: "phoneNumber", // Ensures id is applied to the actual input
              }}
            country={"ng"}
            value={phone}
            onChange={(value) => {
              setPhone(value);
              setValue("phone", value, { shouldValidate: true });
            }}
            inputClass="!w-full !mt-2 !p-3 !text-[#424242] !bg-white focus:!outline-none focus:!ring-1 focus:!ring-[#BDBDBD]"
            buttonClass="!absolute !right-2 !top-6 !border-none !-translate-y-1/2 !bg-white !flex !items-center !p- !flex-row-reverse"
            containerClass="!w-full relative"
            placeholder="+2349012345678"
            disableDropdown={false} // Dropdown remains enabled
            disableCountryCode={true} // Hide +234 next to the flag
          />
          {errors.phone && <p className="text-sm text-red-500">{errors.phone.message}</p>}
        </div>

        {/* Password Field */}
        <div className="relative">
          <label htmlFor="password" className="block text-sm font-medium text-[#424242]">
            Password
          </label>
          <Input
            type={showPassword ? "text" : "password"}
            id="password"
            {...register("password", {
              onChange: (e) => {
                if (!isTyping && e.target.value.length > 0) {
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

        {/* Confirm Password */}
        <div className="relative">
          <label htmlFor="confirmPassword" className="block text-sm font-medium text-[#424242]">
            Confirm Password
          </label>
          <Input
            type={showConfirmPassword ? "text" : "password"}
            id="confirmPassword"
            {...register("confirmPassword", {
              onChange: (e) => {
                if (!isTyping && e.target.value.length > 0) {
                  setIsTyping(true);
                  setShowConfirmPassword(false); // Hide password when typing starts
                }
              },
            })}
            className="mt-2 w-full rounded-md border text-sm lg:text-md border-[#BDBDBD] p-3 text-[#000501] placeholder:text-[#3C3C434A] focus:ring-1 focus:ring-[#BDBDBD] focus:outline-none"
            placeholder="••••••••"
          />
          <button
            type="button"
            className="absolute right-3 top-10 text-gray-500"
            onClick={() => setShowConfirmPassword((prev) => !prev)}
          >
            {showConfirmPassword ? <Eye size={15} /> : <EyeOff size={15} />}
          </button>
          {errors.confirmPassword && (
            <p className="text-sm text-red-500">{errors.confirmPassword.message}</p>
          )}
        </div>


        <button
        type="submit"
        disabled={!isValid || loading}
        className={`w-full rounded-lg py-3 shadow-md transition duration-200 ${
          isValid ? "bg-[#FF6D00] text-white" : "bg-[#E9C7AE] text-[#000501]"
        } ${loading ? "opacity-50 cursor-not-allowed" : ""}`}
      >
        {loading ? "Signing In..." : "Sign In"}
      </button>

      </form>

      <div className="relative my-6 flex items-center justify-center">
        <div className="w-1/8 border-t border-[#BDBDBD]"></div>
        <span className="bg-white px-2 text-sm text-[#BDBDBD]">or</span>
        <div className="w-1/8 border-t border-[#BDBDBD]"></div>
      </div>

      <Button className="flex w-full items-center justify-center rounded-lg border border-[#BDBDBD] px-4 py-2 text-gray-500 transition hover:text-white">
        <FcGoogle className="text-2xl" />
        <span className="text-sm font-medium text-[#424242]">Log in with Google</span>
      </Button>

      <p className="font-['albert sans'] mt-4 text-center text-sm text-[#424242]">
        Already have an account? {" "}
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