import RegisterForm from "./register-form";
import AuthLayout from "@/components/auth/auth-layout";

const page = () => {
  return (
    <AuthLayout imageUrl="/image/smart-home-control.png">
      <RegisterForm />
    </AuthLayout>
  );
};

export default page;
