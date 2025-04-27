"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { useForgotPassword } from "@/services/auth";
import { SuccessModal } from "@/components/auth/success-modal";
import { useState } from "react";

// Validation schema
const ForgotPasswordSchema = z.object({
  email: z.string().email("Invalid email address"),
});

type ForgotPasswordType = z.infer<typeof ForgotPasswordSchema>;

const ForgotPasswordForm = () => {
  const { mutateAsync: forgotPassword } = useForgotPassword();
  const [open, setOpen] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ForgotPasswordType>({
    resolver: zodResolver(ForgotPasswordSchema),
  });

  const onSubmit = async (data: ForgotPasswordType) => {
    try {
      await forgotPassword({ email: data.email });
      setOpen(true);
    } catch (error) {
      toast.error((error as Error).message);
    }
  };

  return (
    <section className="mx-auto w-full max-w-xl pb-4 font-['Poppins'] md:px-12">
      <SuccessModal
        modalState={open}
        title="Recovery Email Sent!"
        description="Please check your email for next steps to reset your password."
      />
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
          <Button
            type="submit"
            // variant="secondary"
            className="w-1/2 bg-orange-200 text-gray-600"
            disabled={isSubmitting}
          >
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
  );
};

export default ForgotPasswordForm;
