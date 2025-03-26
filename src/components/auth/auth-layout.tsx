import Image from "next/image";
import React from "react";

interface PageLayoutPropTypes {
  imageUrl: string;
  children: React.ReactNode;
}

const AuthLayout = ({ imageUrl, children }: PageLayoutPropTypes) => {
  return (
    <main className="flex flex-col items-center bg-white">
      <article className="flex w-full max-w-screen flex-col items-center justify-between rounded-lg bg-white pt-8 md:flex-row lg:items-start">
        {/* Illustration Section */}
        <section className="hidden w-1/2 md:block">
          <Image
            src={imageUrl}
            alt="icon"
            width={900}
            height={900}
            quality={100}
          />
        </section>
        {children}
      </article>
    </main>
  );
};

export default AuthLayout;
