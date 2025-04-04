import Image from "next/image";
import React from "react";

const Logo = ({ secondary = true }: { secondary?: boolean }) => {
  return (
    <Image
      src={secondary ? "/image/QR icon.png" : "/image/logo.png"}
      alt="logo"
      width={600}
      height={600}
      quality={100}
      className="w-20"
    />
  );
};

export default Logo;
