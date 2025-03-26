import React from "react";
import LoginForm from "./login-form";
import AuthLayout from "@/components/auth/auth-layout";

const page = async () => {
  return (
    <main className="flex flex-col items-center bg-white">
      <AuthLayout imageUrl="/image/smart-home-control.png">
        <LoginForm />
      </AuthLayout>
    </main>
  );
};

export default page;
