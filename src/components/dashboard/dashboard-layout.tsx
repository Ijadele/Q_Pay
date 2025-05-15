"use client";
import React, { useState } from "react";
import { AppSidebar } from "../layout/app-sidebar";

interface DashboardLayoutProps {
  children: React.ReactNode;
}

const DashboardLayout = ({ children }: DashboardLayoutProps) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  return (
    <main className="min-h-screen bg-gray-100 pl-0 md:pl-72">
      <AppSidebar
        isSidebarOpen={isSidebarOpen}
        setIsSidebarOpen={setIsSidebarOpen}
      />
      <main className=""> {children}</main>
    </main>
  );
};

export default DashboardLayout;
