import { Bell } from "lucide-react";
import Image from "next/image";
import React from "react";
import { Input } from "../ui/input";
import { FcMenu } from "react-icons/fc";

interface NavbarProps {
  title: string;
}

const Navbar = ({ title }: NavbarProps) => {
  return (
    <header className="flex items-center justify-between p-4 md:px-8 md:pr-12">
      <button className="md:hidden">
        <FcMenu size={30} className="text-black" color="black" />
      </button>
      <h1 className="text-2xl font-bold"> {title} </h1>
      <div className="flex items-center gap-4">
        {/* <div className="relative">
          <Input
            type="search"
            placeholder="Search product name"
            className="w-[240px] rounded-full bg-white py-5 pl-10"
          />
          <svg
            className="absolute top-1/2 left-3 -translate-y-1/2 transform text-gray-400"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.3-4.3" />
          </svg>
        </div> */}
        <Bell size={20} className="text-gray-500" />
        <div className="h-8 w-8 overflow-hidden rounded-full bg-gray-200">
          <Image
            src="/image/freepik-roses-and-flame-wattpad-book-cover-20250417113604JYvK.png"
            alt="User avatar"
            width={32}
            height={32}
            className="object-cover"
          />
        </div>
      </div>
    </header>
  );
};

export default Navbar;
