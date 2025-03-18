import Logo from "@/components/global/logo";
import Image from "next/image";
import React from "react";
import LoginForm from "./LoginForm";

const page = () => {
  return (
    <main className="grid md:grid-cols-2 gap-4 relative px-4 md:px-16 ">
      <div className="absolute top-6 left-6 ">
        <Logo />
      </div>
      <section>
        <Image
          src="/image/smart-home-control.png"
          alt="icon"
          width={1400}
          height={1400}
          quality={100}
        />
      </section>
      <section className="flex flex-col">
        <h1>Welcome back</h1>
        <p>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Consequuntur
          in modi temporibus fugit tempore magni? Tempora consequatur, harum
          vero amet tenetur, ex explicabo eaque, saepe iure quas hic nam
          accusantium!
        </p>
        <LoginForm />
      </section>
    </main>
  );
};

export default page;
