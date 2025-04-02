import React from "react";
import ResetPassword from "./reset-password";
import AuthLayout from "@/components/auth/auth-layout";

const RecoveryPage = () => {
  return (
    <div>
      <AuthLayout
        imageUrl="/image/asking-question.svg"
        disclaimer={
          <div>
            <p className="w-full bg-white px-18 pb-10 text-[#1B1F26B8]">
              Terms of use &amp; Privacy Policy.
            </p>
          </div>
        }
      >
        <ResetPassword />
      </AuthLayout>
    </div>
  );
};

export default RecoveryPage;
