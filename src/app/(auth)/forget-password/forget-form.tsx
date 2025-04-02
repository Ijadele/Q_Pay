"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { useForgotPassword } from "@/services/auth";
import { useRouter } from "next/navigation";

// Validation schema
const ForgotPasswordSchema = z.object({
  email: z.string().email("Invalid email address"),
});

type ForgotPasswordType = z.infer<typeof ForgotPasswordSchema>;

const ForgotPasswordForm = () => {
  const router = useRouter();
  const { mutateAsync: forgotPassword } = useForgotPassword();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ForgotPasswordType>({
    resolver: zodResolver(ForgotPasswordSchema),
  });

  const onSubmit = async (data: ForgotPasswordType) => {
    try {
      // Simulating API call
      await forgotPassword({ email: data.email});
      toast.success("Password reset link sent to your email.");
      router.push('/recovery')
    } catch (error) {
      toast.error("Something went wrong. Please try again.");
    }
  };

  return (
    <section className="w-full max-w-3xl px-12 pt-0 pb-4 font-['Albert Sans'] md:w-1/2 lg:px-18 lg:pr-30">
      <h1 className="mb-4 text-center text-2xl font-bold text-[#222222]">
        Reset Your Password
      </h1>
      <p className="mb-8 text-center text-sm text-zinc-500">
        Type in your registered email address to reset your password
      </p>
      
      <form className="space-y-6" onSubmit={handleSubmit(onSubmit)}>
        {/* Business Email */}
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
            className="mt-2 w-full rounded-md border border-[#BDBDBD] p-3 text-sm text-[#000501] placeholder:text-[#3C3C434A] focus:ring-1 focus:ring-[#BDBDBD] focus:outline-none"
            placeholder="email@example.com"
            {...register("email")}
          />
          {errors.email && (
            <p className="text-sm text-red-500">{errors.email.message}</p>
          )}
        </div>

        {/* Submit Button */}
        <div className="mt-12 flex justify-end text-sm">
          <Button type="submit" className="w-1/2 bg-orange-200 text-gray-600" disabled={isSubmitting}>
            {isSubmitting ? "Processing..." : "Next"}
          </Button>
        </div>
      </form>

      {/* Back to Login */}
      <div className="mt-46">
        <Button className="w-full bg-orange-500 text-white" asChild>
          <Link href="/">Back to Login</Link>
        </Button>
      </div>
    </section>
  )
}

export default ForgotPasswordForm
