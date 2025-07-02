"use client";

import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Image from "next/image";

export default function ProfileUpdateForm() {
  const [showPassword, setShowPassword] = useState(false);
  const [password, setPassword] = useState("password123");

  return (
    <div className="max-w-2xl mx-auto rounded-xl bg-white p-6 shadow-md">
      <h2 className="text-xl font-semibold text-gray-900 mb-6">Profile Update</h2>

      {/* Avatar + Buttons */}
      <div className="flex items-center gap-4 mb-6">
        <Image
          src="/image/smart-home-control.png" // Replace with your actual image source
          alt="Profile"
          width={60}
          height={60}
          className="rounded-full border object-cover"
        />
        <div className="flex gap-2">
          <Button className="bg-orange-500 hover:bg-orange-600 text-white rounded-md px-4 py-2">
            Upload New
          </Button>
          <Button variant="outline" className="rounded-md px-4 py-2">
            Delete
          </Button>
        </div>
      </div>

      {/* Form Fields */}
      <form className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block mb-1 font-medium text-sm">First Name</label>
            <Input placeholder="Josh" className="bg-gray-100 border border-gray-300"/>
          </div>
          <div>
            <label className="block mb-1 font-medium text-sm">Last Name</label>
            <Input placeholder="Warren" className="bg-gray-100 border border-gray-300" />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block mb-1 font-medium text-sm">Phone Number</label>
            <div className="relative">
              <Input
                type="tel"
                placeholder="+2340987654323"
                className="bg-gray-100 border border-gray-300 pr-10"
              />
              <span className="absolute right-3 top-2.5 text-green-500">🟢</span>
            </div>
          </div>
          <div>
            <label className="block mb-1 font-medium text-sm">Password</label>
            <div className="relative">
              <Input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="pr-10 bg-gray-100 border border-gray-300"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-2.5 text-gray-500"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>
        </div>

        <div>
          <label className="block mb-1 font-medium text-sm">Business Email</label>
          <Input
            type="email"
            placeholder="Josh.warren@example.com"
            className="bg-gray-100 border border-gray-300"
          />
        </div>

        <div>
          <label className="block mb-1 font-medium text-sm">Business Name</label>
          <Input 
            className="bg-gray-100 border border-gray-300"
            placeholder="Josh Kitchen"
            />
        </div>

        <div>
          <label className="block mb-1 font-medium text-sm">Location</label>
          <Input
            className="bg-gray-100 border border-gray-300"
            placeholder="2972 Waiju Rd. Santa Ana, Ilupeju 85486, Lagos"
          />
        </div>

        {/* Save Button */}
        <div className="pt-6 flex justify-end">
          <Button type="submit" className="w-1/2 bg-primary text-white rounded-xl">
            Save Changes
          </Button>
        </div>
      </form>
    </div>
  );
}
