import Logo from "@/components/global/logo";
import Image from "next/image";
import React from "react";
import LoginForm from "./login-form";

const Page = async () => {
  return (
    <main className="flex min-h-screen flex-col items-center bg-white">
      <div className="w-full px-8 pt-10 text-left lg:px-20">
        <Logo />
      </div>
      <div>
        <article className="flex w-full max-w-screen flex-col items-end justify-between rounded-lg bg-white pt-8 md:flex-row lg:items-start">
          {/* Illustration Section */}
          <section className="hidden w-9/20 md:block">
            <Image
              src="/image/smart-home-control.png"
              alt="icon"
              width={900}
              height={900}
              quality={100}
              // className="h-auto w-full object-cover"
            />
          </section>
          <LoginForm />
        </article>
      </div>
    </main>
  );
};

export default Page;
