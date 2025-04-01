import RegisterForm from "./register-form";
import AuthLayout from "@/components/auth/auth-layout";

const page = () => {
  return (
    <div>
      <AuthLayout
        imageUrl="/image/smart-home-control.png"
        disclaimer={
          <div>
            <p className="w-full bg-white px-18 pb-10 text-[#1B1F26B8]">
              By signing up to create an account I accept Qore&apos;s{" "}
              <span className="text-black">
                Terms of use &amp; Privacy Policy.
              </span>
            </p>
          </div>
        }
      >
        <RegisterForm />
      </AuthLayout>
    </div>
  );
};

export default page;
