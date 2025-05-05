"use client"
import Navbar from "@/components/layout/navbar";
import EmptyOrderState from "@/components/order/EmptyOrder";
import DashboardSummaryCard from "@/components/order/SummaryCard";
import { Button } from "@/components/ui/button";
import { DollarSign, Plus, ShoppingBag, ShoppingCart, Users } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import React, { useState } from "react";
import { SlHandbag } from 'react-icons/sl'
import{ FaBagShopping } from 'react-icons/fa6'
import OrderTable from "@/app/(dashboard)/order/OrderTable";
import { useCreateOrder, useGetOrders } from "@/services/order";
import { OrderFormModal } from "@/components/order/OrderFormModal";
import { CreateOrUpdateOrderType } from "@/__types__/order";

const Orderpage = () => {
  const [filter, setFilter] = useState("This week")
  const router = useRouter();
  const { data , refetch} = useGetOrders(1)

  const orders = data?.data.rows || [];

  const statusCount = orders.reduce((acc, order) => {
    const status = order.status.toLowerCase();
    acc[status] = (acc[status] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const completed = statusCount["completed"] || 0;
  const pending = statusCount["pending"] || 0;
  const canceled = statusCount["canceled"] || 0;
  const returned = statusCount["returned"] || 0;
  const damaged = statusCount["damaged"] || 0;
  const totalOrders = orders.length;

  const { mutate: createOrder } = useCreateOrder();
 
// const handleCreate = () => {
//   setShowCreateModal(true);
// };

  const handleNewOrderClick = () => {
    router.push("/orders/create"); // or open a modal
  };
  return (
    <div>
      <Navbar title="Orders" />
      <div className="p-8 pr-12">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
      <h2 className="text-md font-semibold text-gray-800">Order Summary</h2>
      <div className="flex gap-6">
      <OrderFormModal
  trigger={
    <Button className="bg-primary rounded-xl text-white flex items-center gap-2">
      <Plus />
      Create a New Order
    </Button>
  }
  onSubmit={(formData: CreateOrUpdateOrderType) =>
    createOrder(formData, {
      onSuccess: () => {
        alert("Order created successfully.");
        refetch(); // ✅ This is enough
      },
      onError: (error: any) => {
        alert(error.message || "Failed to create order.");
      },
    })
  }
/>
 
      </div>
      </div>

      <div className="flex items-center justify-center mb-6 gap-6">

      {/* 1st Card - Revenue */}
      <DashboardSummaryCard
      icon={<SlHandbag className="text-[#7C3A1D]" size={24} />}
      stats={[
        { label: "All Orders", value: totalOrders, color: "text-blue-600" },
        { label: "Pending", value: pending, color: "text-orange-600" },
        { label: "Completed", value: completed, color: "text-green-600" },
      ]}
      filter={filter}
      onFilterChange={(newfilter) => setFilter(newfilter)}
      className="w-full"
    />

    {/* 2nd Card - Orders */}
      <DashboardSummaryCard
        icon={<SlHandbag className="text-[#7C3A1D] bg-none" size={24} />}
        stats={[
          { label: "Canceled", value: canceled, color: "text-red-600" },
          { label: "Returned", value: returned, color: "text-purple-600" },
          { label: "Damaged", value: damaged, color: "text-black" },
        ]}
        filter={filter}
        onFilterChange={setFilter}
        className="w-full"
      />

      {/* 3rd Card - Users */}
      <DashboardSummaryCard
        icon={<ShoppingCart className="text-[#7C3A1D]" size={24} />}
        stats={[
          { label: "Customers", value: 0, color: "text-gray-400"} ]}
        filter={filter}
        onFilterChange={setFilter}
        className="w-1/2"
      />
      </div>
      {/* <EmptyOrderState
      title="No Orders Yet?"
      description="Add products to your store and start selling to see orders here."
      buttonText="New Order"
      onNewOrderClick={handleNewOrderClick}
      icon={<FaBagShopping className="w-8 h-8 text-gray-400" />}
    /> */}

    <OrderTable/>
    </div>
    </div>
  );
};

export default Orderpage;
