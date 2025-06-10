"use client";

import Navbar from "@/components/layout/navbar";
import DashboardSummaryCard from "@/components/order/SummaryCard";
import { Button } from "@/components/ui/button";
import { Plus, ShoppingCart } from "lucide-react";
import Link from "next/link";
import React, { useState } from "react";
import { SlHandbag } from "react-icons/sl";
import OrderTable from "@/app/(dashboard)/order/OrderTable";
// code cleaned up

const OrderPage = () => {
   const [changeCounter, setChangeCounter] = useState(0);

  const handleOrderChange = () => {
    setChangeCounter((prev) => prev + 1);
  };

    return (
    <div>
      <Navbar title="Orders" />
      <div className="p-8 pr-12">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-md font-semibold text-gray-800">Order Summary</h2>
          <Link href="/order/create">
            <Button className="bg-primary flex items-center gap-2 rounded-xl text-white">
              <Plus />
              Create a New Order
            </Button>
          </Link>
        </div>

        <div className="mb-6 flex items-center justify-center gap-6">
          <DashboardSummaryCard
            icon={<SlHandbag className="text-[#7C3A1D]" size={24} />}
            cardType="orders"
            className="w-full"
            refetchDashboardStats={changeCounter}
          />
          <DashboardSummaryCard
            icon={<SlHandbag className="text-[#7C3A1D]" size={24} />}
            cardType="others"
            className="w-full"
            refetchDashboardStats={changeCounter}
          />
          <DashboardSummaryCard
            icon={<ShoppingCart className="text-[#7C3A1D]" size={24} />}
            cardType="customers"
            className="w-1/2"
            refetchDashboardStats={changeCounter}
          />
        </div>
      
          <OrderTable onOrderChange={handleOrderChange} />
      </div>
    </div>
  );
};

export default OrderPage;