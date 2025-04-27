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
    <main className="flex h-[calc(100vh-5rem)] w-full items-center justify-center gap-6 bg-white pt-6 max-md:flex-col">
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
    </main>
  );
};

export default AuthLayout;
