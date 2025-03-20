import Logo from "@/components/global/logo";
import Image from "next/image";
import React from "react";
import LoginForm from "./login-form";
import { cookies } from "next/headers";

const page = async () => {
  const cookie = (await cookies()).get("token");

  if (cookie) {
    window.location.href = "/dashboard";
  }

  return (
    <main className="flex min-h-screen flex-col items-center">
      <div className="w-full px-8 pt-10 text-left lg:px-20">
        <Logo />
      </div>

      <div className="flex w-full flex-col items-center justify-between rounded-lg bg-white pt-8 shadow-lg md:flex-row lg:items-start">
        <section className="hidden w-1/2 md:block">
          <Image
            src="/image/smart-home-control.png"
            alt="icon"
            width={1400}
            height={1400}
            quality={100}
          />
        </section>
        <LoginForm />
      </div>
    </main>
  );
};

export default page;
