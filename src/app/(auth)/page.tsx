import Logo from "@/components/global/logo";
import Image from "next/image";
import React from "react";
import LoginForm from "./login-form";

const page = async () => {
  return (
    <main className="flex min-h-screen flex-col items-center">
      <div className="w-full px-8 py-5 text-left lg:px-20">
        <Logo />
      </div>

      <article className="grid items-center justify-items-center gap-4 md:grid-cols-2">
        <section className="hidden md:block">
          <Image
            src="/image/smart-home-control.png"
            alt="icon"
            width={1400}
            height={1400}
            quality={100}
            className="max-h-[35rem] object-contain"
          />
        </section>
        <LoginForm />
      </article>
    </main>
  );
};

export default page;
