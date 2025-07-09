"use client"
import Navbar from "@/components/layout/navbar";
import DashboardSummaryCard from "@/components/order/SummaryCard";
import { useGetOrderDashboardStats } from "@/services/order";
import React, { useState } from "react";
import OrderTable from "../order/OrderTable";
import ProfitRevenueChart from "./profitRevenueChart";
import { useGetDashboardSummary } from "@/services/dashboard";

const Analyticpage = () => {
  const [dateRange, setDateRange] = useState({ startDate: "", endDate: "" });
  
    const { data: stats } = useGetOrderDashboardStats(dateRange);
    const {data: summaryStats} = useGetDashboardSummary();

    const orderStats = [
    { label: "Completed", value: stats?.completed ?? 0, color: "text-blue-600" },
    { label: "Pending", value: stats?.pending ?? 0, color: "text-purple-600" },
    { label: "Cancelled", value: stats?.completed ?? 0, color: "text-orange-600" },
  ];

  const profitStats = [
    { label: "Total Profit", value: summaryStats?.data.totalProfit ?? 0, color: "text-blue-600" },
    { label: "Revenue", value: summaryStats?.data.revenue ?? 0, color: "text-purple-600" },
    { label: "Sales", value: summaryStats?.data.sales ?? 0, color: "text-green-600" },
  ];

  return <div>
    <Navbar title="Analytics" />
    <div className="px-4 md:px-8 lg:px-12 py-6 space-y-4">
      <h2 className="text-md font-semibold text-gray-800">Reports Overview</h2>

      <div className="flex flex-col gap-8 sm:flex-row sm:justify-between">
        <DashboardSummaryCard
          summaryStats={profitStats}
          showFilter
          className="w-full"
        />
        <DashboardSummaryCard
          summaryStats={orderStats}
          showFilter
          title="Order"
          className="w-full"
          onFilterChange={setDateRange}
        />
      </div>
      <ProfitRevenueChart/>
      <OrderTable compact />
    </div>
  </div>;
};

export default Analyticpage;
