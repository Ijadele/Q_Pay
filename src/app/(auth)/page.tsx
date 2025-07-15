import React from "react";
import LoginForm from "./login-form";
import AuthLayout from "@/components/auth/auth-layout";

// auth layout

const page = async () => {
  return (
    <AuthLayout imageUrl="/image/smart-home-control.png">
      <LoginForm />
    </AuthLayout>
  );
};

export default page;
