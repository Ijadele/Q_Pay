import Error from "@/components/auth/error";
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
        <Button aria-label="Contact Support" className="mt-4">
          Contact Support
        </Button>
      </div>
    </section>
  );
};

export default NotFound;
