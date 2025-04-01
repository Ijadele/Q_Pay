import Image from "next/image";
import React from "react";

interface PageLayoutPropTypes {
  imageUrl: string;
  disclaimer?: React.ReactNode;
  children: React.ReactNode;
}

const AuthLayout = ({
  imageUrl,
  disclaimer,
  children,
}: PageLayoutPropTypes) => {
  return (
    <main className="flex flex-col items-center bg-white">
      <article className="flex w-full max-w-screen flex-col items-center justify-between rounded-lg bg-white pt-8 md:flex-row lg:items-start">
        <section className="hidden w-1/2 md:block">
          <Image
            src={imageUrl}
            alt="icon"
            width={900}
            height={900}
            quality={100}
            className={`mx-auto object-contain ${disclaimer ? "max-h-[30rem]" : "max-h-[35rem]"} `}
          />
          {disclaimer}
        </section>
        {children}
      </article>
    </main>
  );
};

export default AuthLayout;
