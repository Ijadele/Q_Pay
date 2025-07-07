import Navbar from "@/components/layout/navbar";
import React from "react";
import ProfileUpdateForm from "./profile";
import ProfileCard from "@/components/account/profileCard";

const AccountPage = () => {
  return (
    <div>
      <Navbar title="Account" />

      <div className="px-4 md:px-8 lg:px-12 py-6 space-y-4">
        <h2 className="text-lg font-semibold text-gray-700">Admin Role</h2>

        {/* Responsive Layout */}
        <div className="flex flex-col lg:flex-row gap-6">
          <div className="w-full lg:w-1/3">
            <ProfileCard />
          </div>

          <div className="w-full lg:w-2/3">
            <ProfileUpdateForm />
          </div>
        </div>
      </div>
    </div>
  );
};

export default AccountPage;