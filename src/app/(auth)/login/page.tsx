import Logo from "@/components/global/logo";
import Image from "next/image";
import React from "react";
import Link from 'next/link';
import { FcGoogle } from 'react-icons/fc';

const Login = () => {
  return (
    <main className="flex flex-col items-center min-h-screen ">
      {/* Logo Section */}
      <div className="w-full text-left pt-10 px-8 lg:px-20">
        <Logo />
      </div>
      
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
        
        {/* Login Form Section */}
        <section className="max-w-3xl w-full p-12 lg:px-18 md:w-1/2 lg:pr-30 pt-0">
          <h1 className="text-3xl font-bold text-center text-[#222222] mb-4">Welcome back</h1>
          <p className="mb-8 text-sm text-center text-[#9E9E9E]">
          Welcome back! component variant main layer. Pixel strikethrough style text variant edit italic scale.
          </p>
          
          <form className="space-y-6">
            <div className="font-['Rubik']">
              <label htmlFor="email" className="block text-sm font-medium text-[#424242]">Email</label>
              <input
                type="email"
                id="email"
                className="w-full p-3 mt-2 border border-[#BDBDBD] rounded-md focus:outline-none focus:ring-2 focus:ring-green-600"
                placeholder="example@example.com"
              />
            </div>

            <div className="font-['Rubik']">
              <label htmlFor="password" className="block text-sm font-medium text-[#424242]">Password</label>
              <input
                type="password"
                id="password"
                className="w-full p-3 mt-2 border border-[#BDBDBD] rounded-md focus:outline-none focus:ring-2 focus:ring-green-600"
                placeholder="••••••••"
              />
            </div>
            
            <Link className="flex justify-end text-[#000501] text-sm" href="#">Forgot Password?</Link>

            <button
              type="submit"
              className="w-full py-3 bg-[#093824] text-white font-['Rubik'] rounded-lg shadow-md hover:bg-[#06291B] transition duration-200"
            >
              Log In
            </button>
          </form>
          
          {/* OR Divider */}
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
            Don&apos;t have an account?{' '}
            <Link href="/register" className="font-extrabold text-neutral-900 underline text-blue-500 hover:underline">
              Sign up for free
            </Link>
          </p>
        </section>
      </div>
    </main>
  );
};

export default Login;