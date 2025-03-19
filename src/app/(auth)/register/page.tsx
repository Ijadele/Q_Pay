"use client";  

import Logo from '@/components/global/logo';
import { Check } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import React, { useState } from 'react';
import { FcGoogle } from 'react-icons/fc';

const SignIn = () => {
  const [password, setPassword] = useState('');
  const [strength, setStrength] = useState('');
  const [isTyping, setIsTyping] = useState(false);  // New state for tracking typing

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
    <main className="flex flex-col  items-center min-h-screen bg-white">
      <div className="w-full text-left pt-10 px-8 lg:px-20">
        <Logo />
      </div>
    <div>
    <div className="flex flex-col md:flex-row items-center lg:items-start justify-between w-full max-w-screen bg-white shadow-lg rounded-lg pt-8">
        
         {/* Illustration Section */}
         <section className="hidden md:block w-1/2">
        <Image
          src="/image/smart-home-control.png"
          alt="icon"
          width={1400}
          height={1400}
          quality={100}
        />
        </section>
        
        {/* Signup Form Section */}
        <section className="max-w-3xl w-full pb-4 px-12 lg:px-18 md:w-1/2 lg:pr-30 pt-0">
          <h1 className="text-3xl font-bold text-center text-[#222222] mb-4">Create an Account</h1>
          <p className="mb-8 text-sm text-center text-[#9E9E9E]">
            Welcome back! component variant main layer. Pixel strikethrough style text variant edit italic scale.
          </p>

          <form className="space-y-6">
            <div className="font-['Rubik'] text-[#424242]">
              <label htmlFor="fullName" className="block text-sm font-medium text-[#424242]">Full Name</label>
              <input
                type="text"
                id="fullName"
                className="text-[#424242] w-full p-3 mt-2 border border-[#BDBDBD] rounded-md focus:outline-none focus:ring-1 focus:ring-[#BDBDBD]"
                placeholder="John Doe"
              />
            </div>

            <div className="font-['Rubik']">
              <label htmlFor="email" className="block text-sm font-medium text-[#424242]">Email</label>
              <input
                type="email"
                id="email"
                className="text-[#424242] w-full p-3 mt-2 border border-[#BDBDBD] rounded-md focus:outline-none focus:ring-1 focus:ring-[#BDBDBD]"
                placeholder="email@gmail.com"
              />
            </div>

            <div className="font-['Rubik']">
              <label htmlFor="password" className="block text-sm font-medium text-[#424242]">Password</label>
              <input
                type="password"
                id="password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  evaluateStrength(e.target.value);
                  setIsTyping(true);  // Set typing state to true
                }}
                onBlur={() => {
                  if (!password) setIsTyping(false); // Hide when input is empty
                }}
                className="text-[#424242] w-full p-3 mt-2 border border-[#BDBDBD] rounded-md focus:outline-none focus:ring-1 focus:ring-[#BDBDBD]"
                placeholder="••••••••"
              />

              {/* Show password strength indicator only when typing */}
              {isTyping && (
                <div className="mt-2 text-sm">
                  <ul className="grid grid-cols-2 text-xs text-[#000501] list-none mt-1 space-y-1">
                    <li className={`flex items-center text-${strength === "Strong" ? "green" : strength === "Medium" ? "yellow" : "red"}-600`}>
                      <Check className="text-[#000501] w-4 h-4 mr-2" /> Password Strength: {strength}
                    </li>
                    <li className={`flex items-center ${/\d/.test(password) ? "text-green-600" : "text-[#000501]"}`}>
                      <Check className="text-[#000501] w-4 h-4 mr-2" /> Cannot contain name or email address
                    </li>
                    <li className={`flex items-center ${/[!@#$%^&*(),.?":{}|<>]/.test(password) ? "text-green-600" : "text-[#000501]"}`}>
                      <Check className="text-[#000501] w-4 h-4 mr-2" /> Contains a number or symbol
                    </li>
                    <li className={`flex items-center ${password.length >= 8 ? "text-green-600" : "text-[#000501]"}`}>
                      <Check className="text-[#000501] w-4 h-4 mr-2" /> At least 8 characters
                    </li>
                  </ul>
                </div>
              )}
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-[#093824] text-white font-['Rubik'] rounded-lg shadow-md hover:bg-[#06291B] transition duration-200"
            >
              Sign In
            </button>
          </form>

          <div className="relative justify-center my-6 flex items-center">
            <div className="w-1/8 border-t border-gray-400"></div>
            <span className="px-2 text-sm text-gray-500 bg-white">or</span>
            <div className="w-1/8 border-t border-gray-400"></div>
          </div>

          <button className="flex items-center justify-center w-full border border-[#BDBDBD] rounded-lg px-4 py-2 text-gray-500 hover:text-white transition">
            <FcGoogle className="text-2xl mr-2" />
            <span className="text-[#424242] text-sm font-medium">Log In with Google</span>
          </button>

          <p className="mt-6 text-sm text-center text-gray-600">
            Already have an account?{' '}
            <Link href="/login" className="font-extrabold text-neutral-900 underline text-blue-500 hover:underline">
              Log-in
            </Link>
          </p>
        </section>
      </div>
      <p className='pb-4 px-18 bg-white w-full text-[#1B1F26B8]'>By signing up to create an account I accept Qore’s <span className='text-black'>Terms of use & Privacy Policy.</span></p>
    </div>
       
    </main>
  );
};

export default SignIn;