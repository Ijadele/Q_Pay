"use client";
import { Copy, Share2 } from "lucide-react";
import Image from "next/image";
import { toast } from "sonner";
import ChangePasswordWrapper from "./changePassword";

export default function ProfileCard() {
  const email = "Josh.warren@example.com";

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(email);
    toast.success("Email copied to clipboard");
  };

  return (
    <div className="flex flex-col justify-center gap-5">
    <div className="w-full max-w-sm mx-auto rounded-xl border p-6 shadow-md bg-white text-center space-y-4 sm:max-w-full md:max-w-sm">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-base font-semibold text-gray-900">Profile</h2>
        <button className="text-gray-700 hover:text-gray-900">
          <Share2 size={16} />
        </button>
      </div>

      {/* Profile Image */}
      <div className="flex justify-center">
        <Image
          src="/image/smart-home-control.png"
          alt="Josh Warren"
          width={80}
          height={80}
          className="rounded-full border object-cover"
        />
      </div>

      {/* Name & Email */}
      <div>
        <h3 className="text-lg font-bold text-gray-900">Josh Warren</h3>
        <div className="flex items-center justify-center text-sm text-gray-500 break-all">
          {email}
          <button onClick={handleCopyEmail} className="ml-2 text-blue-500">
            <Copy size={14} />
          </button>
        </div>
      </div>
    </div>

    <ChangePasswordWrapper/>
    </div>
    
  );
}
