"use client";
import React from "react";
import { Button } from "../ui/button";
import { FcGoogle } from "react-icons/fc";
import { useGoogleSignin } from "@/services/auth";

const GoogleAuth = () => {
  const { mutate: googleSignIn } = useGoogleSignin();

  return (
    <Button
      variant="secondary"
      className="flex w-full cursor-pointer items-center justify-center"
      onClick={() => {
        googleSignIn();
      }}
    >
      <FcGoogle className="text-2xl" />
      <span className="text-sm font-medium text-[#424242]">
        Log in with Google
      </span>
    </Button>
  );
};

export default GoogleAuth;
