import Image from "next/image";
import React from "react";

const Logo = () => {
  return (
    <Image
      src="/image/logo.png"
      alt="logo"
      width={600}
      height={600}
      quality={100}
      className="w-20"
    />
  );
};

export default Logo;
