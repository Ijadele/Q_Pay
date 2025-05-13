"use client";
import Navbar from "@/components/layout/navbar";
import EmptyOrderState from "@/components/order/EmptyOrder";
import DashboardSummaryCard from "@/components/order/SummaryCard";
import { Button } from "@/components/ui/button";
import { Plus, ShoppingCart } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";
import { SlHandbag } from 'react-icons/sl';
import { FaBagShopping } from 'react-icons/fa6';
import OrderTable from "@/app/(dashboard)/order/OrderTable";
import { useCreateOrder, useGetOrders } from "@/services/order";
import { CreateOrUpdateOrderType, Order } from "@/__types__/order";

const Orderpage = () => {
  const [page, setPage] = useState(1); 
  const limit = 10;
  const [filter, setFilter] = useState("This week");
  const [shouldRefresh, setShouldRefresh] = useState(false);

  const router = useRouter();
  const { data, refetch, isLoading, isError } = useGetOrders(page);
  const orders = data?.data.rows || [];
  const totalCount: number = data?.data?.count || 0;
  const totalPages = Math.ceil(totalCount / limit);

  // Define the state with the exact shape
  const [statusCount, setStatusCount] = useState<{
    completed: number;
    pending: number;
    canceled: number;
    returned: number;
    damaged: number;
  }>({
    completed: 0,
    pending: 0,
    canceled: 0,
    returned: 0,
    damaged: 0,
  });

  const [totalOrders, setTotalOrders] = useState(0);

 

  // Update the status count and total orders
  const getStatusCounts = (ordersList: typeof orders) => {
    const counts = {
      completed: 0,
      pending: 0,
      canceled: 0,
      returned: 0,
      damaged: 0,
    };
  
    // Define a type for the valid status keys
    const validStatusKeys = ["completed", "pending", "canceled", "returned", "damaged"] as const;
    
    for (const order of ordersList) {
      const status = order.status?.toLowerCase();
      if (status && validStatusKeys.includes(status as keyof typeof counts)) {
        counts[status as keyof typeof counts]++; // Now TypeScript knows status is a valid key
      }
    }
  
    return counts;
  };
  

  // Recalculate status count and total orders whenever orders change
  useEffect(() => {
    const updatedStatusCount = getStatusCounts(orders);
    setStatusCount(updatedStatusCount); // Now TypeScript won't complain
    setTotalOrders(orders.length);
  }, [orders]);

  // Refetch when we manually request refresh
  useEffect(() => {
    if (shouldRefresh) {
      refetch().then(() => {
        setShouldRefresh(false);
      });
    }
  }, [shouldRefresh, refetch]);

  const { mutate: createOrder } = useCreateOrder(1);

  const handleNewOrderClick = () => {
    router.push("/order/create");
  };

  
  const handleDeleteOrder = (deletedOrder: Order) => {
    // Decrement the corresponding status count
    setStatusCount((prevCount) => ({
      ...prevCount,
      [deletedOrder.status.toLowerCase()]: Math.max(0, prevCount[deletedOrder.status.toLowerCase() as keyof typeof prevCount] - 1),
    }));
  
    // Decrement totalOrders
    setTotalOrders((prevTotal) => Math.max(0, prevTotal - 1));
  };
  

  return (
    <div>
      <Navbar title="Orders" />
      <div className="p-8 pr-12">
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-md font-semibold text-gray-800">Order Summary</h2>
          <div className="flex gap-6">
              <Button className="bg-primary rounded-xl text-white flex items-center gap-2"
                onClick={() => router.push('/order/create')}>
                  <Plus />
                  Create a New Order
              </Button>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="flex items-center justify-center mb-6 gap-6">
          {/* 1st Card */}
          <DashboardSummaryCard
            icon={<SlHandbag className="text-[#7C3A1D]" size={24} />}
            stats={[
              { label: "All Orders", value: totalOrders, color: "text-blue-600" },
              { label: "Pending", value: statusCount.pending, color: "text-orange-600" },
              { label: "Completed", value: statusCount.completed, color: "text-green-600" },
            ]}
            filter={filter}
            onFilterChange={setFilter}
            className="w-full"
          />

          {/* 2nd Card */}
          <DashboardSummaryCard
            icon={<SlHandbag className="text-[#7C3A1D]" size={24} />}
            stats={[
              { label: "Canceled", value: statusCount.canceled, color: "text-red-600" },
              { label: "Returned", value: statusCount.returned, color: "text-purple-600" },
              { label: "Damaged", value: statusCount.damaged, color: "text-black" },
            ]}
            filter={filter}
            onFilterChange={setFilter}
            className="w-full"
          />

          {/* 3rd Card */}
          <DashboardSummaryCard
            icon={<ShoppingCart className="text-[#7C3A1D]" size={24} />}
            stats={[
              { label: "Customers", value: 0, color: "text-gray-400" },
            ]}
            filter={filter}
            onFilterChange={setFilter}
            className="w-1/2"
          />
        </div>

        {/* Orders Table or Empty State */}
        {(orders.length === 0) ? (
          <EmptyOrderState
            title="No Orders Yet?"
            description="Add products to your store and start selling to see orders here."
            buttonText="New Order"
            onNewOrderClick={handleNewOrderClick}
            icon={<FaBagShopping size={24} className="text-gray-400" />}
          />
        ) : (
          <OrderTable 
          refetchOrders={refetch} 
          isLoading={isLoading}
          isError={isError}
          totalPages={totalPages}
          orders={orders} 
          onDeleteOrder={handleDeleteOrder} 
          page={page}
          setPage={setPage}/>
        )}
      </div>
    </div>
  );
};

export default Orderpage;