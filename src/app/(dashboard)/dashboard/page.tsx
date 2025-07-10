"use client";

import React from "react";
import Navbar from "@/components/layout/navbar";
import DashboardSummaryCard from "@/components/order/SummaryCard";
import SalesPurchaseChart from "./salesProfitChart";
import { useGetOrderDashboardStats } from "@/services/order";
import OrderTable from "../order/OrderTable";
import { useGetDashboardInventory, useGetDashboardSummary } from "@/services/dashboard";
const DashboardPage = () => {
  const { data: stats } = useGetOrderDashboardStats();
  const {data: summaryStats} = useGetDashboardSummary();
  const {data: inventoryStats} = useGetDashboardInventory();

  const profitStats = [
    { label: "Total Profit", value: summaryStats?.data.totalProfit ?? 0, color: "text-blue-600" },
    { label: "Revenue", value: summaryStats?.data.revenue ?? 0, color: "text-purple-600" },
    { label: "Sales", value: summaryStats?.data.sales ?? 0, color: "text-green-600" },
  ];

  const orderStats = [
    { label: "Completed", value: stats?.completed ?? 0, color: "text-blue-600" },
    { label: "Pending", value: stats?.pending ?? 0, color: "text-purple-600" },
    { label: "Cancelled", value: stats?.canceled ?? 0, color: "text-orange-600" },
  ];

  const orderSummaryStats = [
    { label: "Ordered", value: stats?.allOrders ?? 0, color: "text-blue-600" },
    { label: "Cancelled", value: stats?.canceled ?? 0, color: "text-orange-600" },
  ];

  const productStats = [
    { label: "Product Quantity", value: inventoryStats?.data.productQuantity ?? 0, color: "text-blue-600" },
    { label: "Categories", value: inventoryStats?.data.categories ?? 0, color: "text-grey-600" },
  ];

  return (
    <div>
      <Navbar title="Dashboard" />

      <div className="px-4 py-6 md:px-8 lg:px-12 space-y-6">
        <h2 className="text-md font-semibold text-gray-800">Reports Overview</h2>

        {/* Top Summary Cards */}
        <div className="flex flex-col gap-6 lg:flex-row">
          <DashboardSummaryCard
            summaryStats={profitStats}
            title="Sales Overview"
            className="w-full"
          />
          <DashboardSummaryCard
            summaryStats={orderStats}
            title="Purchase Overview"
            className="w-full"
          />
        </div>

        {/* Chart and Right Summary Cards */}
        <div className="flex flex-col-reverse gap-6 lg:flex-row">
          {/* Left: Chart */}
          <div className="w-full lg:w-3/5">
            <SalesPurchaseChart />
          </div>

          {/* Right: Small Summary Cards */}
          <div className="w-full lg:w-2/5 flex flex-col gap-4 md:gap-10">
            <DashboardSummaryCard
              summaryStats={orderSummaryStats}
              title="Order Summary"
              className="w-full"
            />
            <DashboardSummaryCard
              summaryStats={productStats}
              title="Product Summary"
              className="w-full"
            />
          </div>
        </div>
        <OrderTable compact />
      </div>
    </div>
  );
};

export default DashboardPage;