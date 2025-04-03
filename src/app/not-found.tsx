import Error from "@/components/auth/error";
import Verification from "@/components/auth/verification";
import { Button } from "@/components/ui/button";
import React from "react";

const NotFound = () => {
  return (
    <section className="flex min-h-screen items-center justify-center bg-white">
      <div className="max-w-sm text-center">
        <Error
          title="Oh No! Error 404"
          subtext="Please check your email for Oops! That page seems to have taken a detour. Let us guide you back to your destination."
        />
        <div className="mt-4">
          <Button aria-label="Contact Support">Contact Support</Button>
        </div>
        <p className="text-yellow-1000 text-5xl font-bold">hello world</p>
      </div>
    </section>
  );
};

export default NotFound;
