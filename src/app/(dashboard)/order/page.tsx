"use client";

import Navbar from "@/components/layout/navbar";
import DashboardSummaryCard from "@/components/order/SummaryCard";
import { Button } from "@/components/ui/button";
import { Plus, ShoppingCart } from "lucide-react";
import Link from "next/link";
import React, { useState } from "react";
import { SlHandbag } from "react-icons/sl";
import OrderTable from "@/app/(dashboard)/order/OrderTable";
import { useGetOrderDashboardStats } from "@/services/order";

const OrderPage = () => {
  const [dateRange, setDateRange] = useState({ startDate: "", endDate: "" });

  const { data: stats } = useGetOrderDashboardStats(dateRange);

  const orderStats = [
    {
      label: "All Orders",
      value: stats?.allOrders ?? 0,
      color: "text-blue-600",
    },
    { label: "Pending", value: stats?.pending ?? 0, color: "text-orange-600" },
    {
      label: "Completed",
      value: stats?.completed ?? 0,
      color: "text-green-600",
    },
  ];

  const othersStats = [
    { label: "Canceled", value: stats?.canceled ?? 0, color: "text-red-600" },
    {
      label: "Returned",
      value: stats?.returned ?? 0,
      color: "text-purple-600",
    },
    { label: "Damaged", value: stats?.damaged ?? 0, color: "text-black" },
  ];

  const customerStats = [
    {
      label: "Customers",
      value: stats?.customers ?? 0,
      color: "text-gray-400",
    },
  ];

  return (
    <div>
      <Navbar title="Orders" />
      <div className="px-4 py-6 sm:px-8 sm:pr-12">
        <div className="mb-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <h2 className="text-md font-semibold text-gray-800">Order Summary</h2>
          <Link href="/order/create">
            <Button className="bg-primary flex w-full items-center gap-2 rounded-xl text-white sm:w-auto">
              <Plus />
              Create a New Order
            </Button>
          </Link>
        </div>

        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:gap-6">
          <DashboardSummaryCard
            icon={<SlHandbag className="text-[#7C3A1D]" size={24} />}
            summaryStats={orderStats}
            className="w-full"
            showFilter
            onFilterChange={setDateRange}
          />
          <DashboardSummaryCard
            icon={<SlHandbag className="text-[#7C3A1D]" size={24} />}
            summaryStats={othersStats}
            className="w-full"
            showFilter
            onFilterChange={setDateRange}
          />
          <DashboardSummaryCard
            icon={<ShoppingCart className="text-[#7C3A1D]" size={24} />}
            summaryStats={customerStats}
            className="w-full sm:w-1/2"
            showFilter
            onFilterChange={setDateRange}
          />
        </div>

        <OrderTable />
      </div>
    </div>
  );
};

export default OrderPage;
