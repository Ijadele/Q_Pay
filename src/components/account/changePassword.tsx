"use client";
import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function ChangePasswordWrapper() {
  const [showForm, setShowForm] = useState(false);

  return (
    <div className="flex flex-col items-center pt-2 min-h-screen">
      {/* Only show the button when form is not visible */}
      {!showForm && (
        <Button
          onClick={() => setShowForm(true)}
          className="mb-6 w-full bg-white text-md text-black font-semibold hover:bg-orange-600"
        >
          Change Password
        </Button>
      )}

      {/* Transition container */}
      <div
        className={`transition-all duration-500 ease-in-out ${
          showForm ? "opacity-100 scale-100" : "opacity-0 scale-95 pointer-events-none"
        } w-full max-w-md rounded-xl border border-gray-300 bg-white p-6 shadow-md`}
      >
        <h2 className="mb-4 text-lg font-semibold text-gray-900">Change Password</h2>

        <PasswordInput label="Current Password" />
        <p className="mb-4 mt-1 text-sm text-red-600">
          Forgot Current Password? <span className="cursor-pointer underline">Click here</span>
        </p>

        <PasswordInput label="New Password" />
        <PasswordInput label="Re-enter Password" />

        <Button className="mt-6 w-full bg-orange-500 text-white hover:bg-orange-600">
          Save Change
        </Button>
      </div>
    </div>
  );
}

function PasswordInput({ label }: { label: string }) {
  const [show, setShow] = useState(false);

  return (
    <div className="mb-4">
      <Label className="mb-1 block text-sm font-medium text-gray-800">{label}</Label>
      <div className="relative">
        <Input
          type={show ? "text" : "password"}
          placeholder="Enter password"
          className="pr-10"
        />
        <button
          type="button"
          onClick={() => setShow((prev) => !prev)}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500"
        >
          {show ? <EyeOff size={18} /> : <Eye size={18} />}
        </button>
      </div>
    </div>
  );
}
