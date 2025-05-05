import React from "react";
import { Button } from "../ui/button";
import { FcGoogle } from "react-icons/fc";

const GoogleAuth = () => {
  return (
    <Button
      variant="secondary"
      className="flex w-full cursor-pointer items-center justify-center"
    >
      <FcGoogle className="text-2xl" />
      <span className="text-sm font-medium text-[#424242]">
        Log in with Google
      </span>
    </Button>
  );
};

export default GoogleAuth;
