"use client";

import Logo from "@/components/global/logo";
import Image from "next/image";
import RegisterForm from "./register-form";

const SignIn = () => {
  return (
    <main className="flex min-h-screen flex-col items-center bg-white">
      <div className="w-full px-8 pt-10 text-left lg:px-20">
        <Logo />
      </div>
      <div>
        <article className="flex w-full max-w-screen flex-col items-center justify-between rounded-lg bg-white pt-8 shadow-lg md:flex-row lg:items-start">
          {/* Illustration Section */}
          <section className="mt-8 hidden w-1/2 md:block">
            <Image
              src="/image/smart-home-control.png"
              alt="icon"
              width={1400}
              height={1400}
              quality={100}
            />
          </section>
          {/* Signup Form Section */}
          <RegisterForm />
        </article>
      </div>
    </main>
  );
};

export default SignIn;
