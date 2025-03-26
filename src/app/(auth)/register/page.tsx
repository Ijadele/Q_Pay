"use client"; 

import Logo from "@/components/global/logo";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Eye, EyeOff } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React, { useState } from "react";
import { FcGoogle } from "react-icons/fc";
import PhoneInput from 'react-phone-input-2';
import 'react-phone-input-2/lib/style.css'; // Import default styles
import RegisterForm from "./register-form";

const SignIn = () => {

  return (
    <main className="flex min-h-screen flex-col items-center bg-white">
      <div className="w-full px-8 pt-10 text-left lg:px-20">
        <Logo />
      </div>
      <div>
        <article className="flex w-full max-w-screen flex-col items-center justify-between rounded-lg bg-white pt-8 shadow-lg md:flex-row lg:items-start">
          {/* Illustration Section */}
          <section className="hidden w-1/2 md:block mt-8">
            <Image
              src="/image/smart-home-control.png"
              alt="icon"
              width={1400}
              height={1400}
              quality={100}
            />
          </section>

          {/* Signup Form Section */}
          <RegisterForm />
        </article>
      </div>
    </main>
  );
};

export default SignIn;