"use client";

import { useEffect, useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Image from "next/image";
import { useGetProfile, useUpdateProfile } from "@/services/user";
import { toast } from "sonner";

export default function ProfileUpdateForm() {
  const { data: profile, isLoading } = useGetProfile();
  const { mutateAsync: updateProfile } = useUpdateProfile();

  const [showPassword, setShowPassword] = useState(false);
  const [password, setPassword] = useState("password123");

  const [form, setForm] = useState({
    first_name: "",
    last_name: "",
    email: "",
    phone: "",
    name: "",
    image: "",
  });

  useEffect(() => {
    if (profile) {
      setForm({
        first_name: profile.first_name || "",
        last_name: profile.last_name || "",
        email: profile.email || "",
        phone: profile.phone || "",
        name: profile.name || "",
        image: profile.image || "",
      });
    }
  }, [profile]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      const formData = new FormData();
      formData.append("first_name", form.first_name || "");
      formData.append("last_name", form.last_name || "");
      formData.append("email", form.email || "");
      formData.append("phone", form.phone || "");
      formData.append("name", form.name || "");
      formData.append("image", form.image || "");

      await updateProfile(formData);
      toast.success("Profile updated successfully!");
    } catch {
      toast.error("Failed to update profile.");
    }
  };

  if (isLoading) return <div className="text-center">Loading...</div>;

  return (
    <div className="mx-auto max-w-2xl rounded-xl bg-white p-6 shadow-md">
      <h2 className="mb-6 text-xl font-semibold text-gray-900">
        Profile Update
      </h2>

      {/* Avatar + Buttons */}
      <div className="mb-6 flex items-center gap-4">
        <Image
          src={profile?.image || "/image/smart-home-control.png"} // Replace with your actual image source
          alt="Profile"
          width={60}
          height={60}
          className="rounded-full border object-cover"
        />
        <Button className="rounded-md bg-orange-500 px-4 py-2 text-white hover:bg-orange-600">
          Upload New
        </Button>
      </div>

      {/* Form Fields */}
      <form className="space-y-4" onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div>
            <label className="mb-1 block text-sm font-medium">First Name</label>
            <Input
              name="first_name"
              value={form.first_name}
              onChange={handleChange}
              placeholder="Josh"
              className="border border-gray-300 bg-gray-100"
            />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium">Last Name</label>
            <Input
              name="last_name"
              value={form.last_name}
              onChange={handleChange}
              placeholder="Warren"
              className="border border-gray-300 bg-gray-100"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div>
            <label className="mb-1 block text-sm font-medium">
              Phone Number
            </label>
            <div className="relative">
              <Input
                name="phone"
                value={form.phone}
                onChange={handleChange}
                type="tel"
                placeholder="+2340987654323"
                className="border border-gray-300 bg-gray-100 pr-10"
              />
              <span className="absolute top-2.5 right-3 text-green-500">
                🟢
              </span>
            </div>
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium">Password</label>
            <div className="relative">
              <Input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="border border-gray-300 bg-gray-100 pr-10"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute top-2.5 right-3 text-gray-500"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium">
            Business Email
          </label>
          <Input
            name="email"
            value={form.email}
            onChange={handleChange}
            type="email"
            placeholder="Josh.warren@example.com"
            readOnly
            className="cursor-not-allowed border border-gray-300 bg-gray-100 text-gray-500"
          />
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium">
            Business Name
          </label>
          <Input
            name="name"
            value={form.name}
            onChange={handleChange}
            type="text"
            className="border border-gray-300 bg-gray-100"
            placeholder="Josh Kitchen"
          />
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium">Location</label>
          <Input
            className="border border-gray-300 bg-gray-100"
            placeholder="2972 Waiju Rd. Santa Ana, Ilupeju 85486, Lagos"
          />
        </div>

        {/* Save Button */}
        <div className="flex justify-end pt-6">
          <Button
            type="submit"
            className="bg-primary w-1/2 rounded-xl text-white"
          >
            Save Changes
          </Button>
        </div>
      </form>
    </div>
  );
}
