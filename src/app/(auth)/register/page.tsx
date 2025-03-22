"use client";

import Logo from "@/components/global/logo";
import { Check } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React, { useState } from "react";
import { FcGoogle } from "react-icons/fc";

const SignIn = () => {
  const [password, setPassword] = useState("");
  const [strength, setStrength] = useState("");
  const [isTyping, setIsTyping] = useState(false); // New state for tracking typing

  const evaluateStrength = (pwd: string) => {
    let strengthLevel = "Weak";
    const hasNumber = /\d/.test(pwd);
    const hasSymbol = /[!@#$%^&*(),.?":{}|<>]/.test(pwd);
    const isLong = pwd.length >= 8;

    if (isLong && hasNumber && hasSymbol) {
      strengthLevel = "Strong";
    } else if (isLong && (hasNumber || hasSymbol)) {
      strengthLevel = "Medium";
    }

    setStrength(strengthLevel);
  };

  return (
    <main className="flex min-h-screen flex-col items-center bg-white">
      <div className="w-full px-8 pt-10 text-left lg:px-20">
        <Logo />
      </div>
      <div>
        <div className="flex w-full max-w-screen flex-col items-center justify-between rounded-lg bg-white pt-8 shadow-lg md:flex-row lg:items-start">
          {/* Illustration Section */}
          <section className="hidden w-1/2 md:block">
            <Image
              src="/image/smart-home-control.png"
              alt="icon"
              width={1400}
              height={1400}
              quality={100}
            />
          </section>

          {/* Signup Form Section */}
          <section className="w-full max-w-3xl px-12 pt-0 pb-4 md:w-1/2 lg:px-18 lg:pr-30">
            <h1 className="mb-4 text-center text-3xl font-bold text-[#222222]">
              Create an Account
            </h1>
            <p className="mb-8 text-center text-sm text-[#9E9E9E]">
              Welcome back! component variant main layer. Pixel strikethrough
              style text variant edit italic scale.
            </p>

            <form className="space-y-6">
              <div className="font-['Rubik'] text-[#424242]">
                <label
                  htmlFor="fullName"
                  className="block text-sm font-medium text-[#424242]"
                >
                  Full Name
                </label>
                <input
                  type="text"
                  id="fullName"
                  className="mt-2 w-full rounded-md border border-[#BDBDBD] p-3 text-[#424242] focus:ring-1 focus:ring-[#BDBDBD] focus:outline-none"
                  placeholder="John Doe"
                />
              </div>

              <div className="font-['Rubik']">
                <label
                  htmlFor="email"
                  className="block text-sm font-medium text-[#424242]"
                >
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  className="mt-2 w-full rounded-md border border-[#BDBDBD] p-3 text-[#424242] focus:ring-1 focus:ring-[#BDBDBD] focus:outline-none"
                  placeholder="email@gmail.com"
                />
              </div>

              <div className="font-['Rubik']">
                <label
                  htmlFor="password"
                  className="block text-sm font-medium text-[#424242]"
                >
                  Password
                </label>
                <input
                  type="password"
                  id="password"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    evaluateStrength(e.target.value);
                    setIsTyping(true); // Set typing state to true
                  }}
                  onBlur={() => {
                    if (!password) setIsTyping(false); // Hide when input is empty
                  }}
                  className="mt-2 w-full rounded-md border border-[#BDBDBD] p-3 text-[#424242] focus:ring-1 focus:ring-[#BDBDBD] focus:outline-none"
                  placeholder="••••••••"
                />

                {/* Show password strength indicator only when typing */}
                {isTyping && (
                  <div className="mt-2 text-sm">
                    <ul className="mt-1 grid list-none grid-cols-2 space-y-1 text-xs text-[#000501]">
                      <li
                        className={`flex items-center text-${strength === "Strong" ? "green" : strength === "Medium" ? "yellow" : "red"}-600`}
                      >
                        <Check className="mr-2 h-4 w-4 text-[#000501]" />{" "}
                        Password Strength: {strength}
                      </li>
                      <li
                        className={`flex items-center ${/\d/.test(password) ? "text-green-600" : "text-[#000501]"}`}
                      >
                        <Check className="mr-2 h-4 w-4 text-[#000501]" /> Cannot
                        contain name or email address
                      </li>
                      <li
                        className={`flex items-center ${/[!@#$%^&*(),.?":{}|<>]/.test(password) ? "text-green-600" : "text-[#000501]"}`}
                      >
                        <Check className="mr-2 h-4 w-4 text-[#000501]" />{" "}
                        Contains a number or symbol
                      </li>
                      <li
                        className={`flex items-center ${password.length >= 8 ? "text-green-600" : "text-[#000501]"}`}
                      >
                        <Check className="mr-2 h-4 w-4 text-[#000501]" /> At
                        least 8 characters
                      </li>
                    </ul>
                  </div>
                )}
              </div>

              <button
                type="submit"
                className="w-full rounded-lg bg-[#093824] py-3 font-['Rubik'] text-white shadow-md transition duration-200 hover:bg-[#06291B]"
              >
                Sign In
              </button>
            </form>

            <div className="relative my-6 flex items-center justify-center">
              <div className="w-1/8 border-t border-gray-400"></div>
              <span className="bg-white px-2 text-sm text-gray-500">or</span>
              <div className="w-1/8 border-t border-gray-400"></div>
            </div>

            <button className="flex w-full items-center justify-center rounded-lg border border-[#BDBDBD] px-4 py-2 text-gray-500 transition hover:text-white">
              <FcGoogle className="mr-2 text-2xl" />
              <span className="text-sm font-medium text-[#424242]">
                Log In with Google
              </span>
            </button>

            <p className="mt-6 text-center text-sm text-gray-600">
              Already have an account?{" "}
              <Link
                href="/login"
                className="font-extrabold text-blue-500 text-neutral-900 underline hover:underline"
              >
                Log-in
              </Link>
            </p>
          </section>
        </div>
        <p className="w-full bg-white px-18 pb-4 text-[#1B1F26B8]">
          By signing up to create an account I accept Qore’s{" "}
          <span className="text-black">Terms of use & Privacy Policy.</span>
        </p>
      </div>
    </main>
  );
};

export default SignIn;
