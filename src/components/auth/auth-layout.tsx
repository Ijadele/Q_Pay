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
    <main className="flex h-[calc(100vh-4rem)] w-full items-center justify-center gap-6 bg-white max-md:flex-col max-md:pt-6">
      <section className="my-auto hidden h-full max-h-[80rem] w-1/2 flex-col items-center justify-center md:flex">
        <Image
          src={imageUrl}
          alt="icon"
          width={900}
          height={900}
          quality={100}
          className={`mx-auto object-contain ${disclaimer ? "h-[calc(100%-5rem)] max-h-[75rem]" : "h-full"}`}
        />
        {disclaimer}
      </section>
      <section className="w-full md:w-1/2">{children}</section>
    </main>
  );
};

export default AuthLayout;
