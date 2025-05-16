"use client";

import Navbar from "@/components/layout/navbar";
import EmptyOrderState from "@/components/order/EmptyOrder";
import DashboardSummaryCard from "@/components/order/SummaryCard";
import { Button } from "@/components/ui/button";
import { Plus, ShoppingCart } from "lucide-react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import React, { useEffect, useState } from "react";
import { SlHandbag } from "react-icons/sl";
import { FaBagShopping } from "react-icons/fa6";
import OrderTable from "@/app/(dashboard)/order/OrderTable";
import { useCreateOrder, useGetOrders } from "@/services/order";
import { Order } from "@/__types__/order";

const OrderPage = () => {
  const router = useRouter();
  const [dateFilter, setDateFilter] = useState("This week");
  const searchParams = useSearchParams();

  // Use UseState or memos, get rid of the search params
  const page = parseInt(searchParams.get("page") || "1");
  const search = searchParams.get("search") || "";
  const status = searchParams.get("status") || "";
  const type = searchParams.get("type") || "";
  const date = searchParams.get("date") || "";
// You're requesting a data from a far end, always declare variables where they are needed
  const limit = 10;
  // move to the order table and do the filtering using state
    const { data, refetch, isLoading, isError } = useGetOrders({
    page,
    perPage: limit,
    search,
    status,
    type,
    date,
  });

  const orders = data?.data.rows || [];
  const totalCount = data?.data.count || 0;
  const totalPages = Math.ceil(totalCount / limit);  //remove

  // don't use the state in the parent component, use it directly on the component that is needed DashboardSummaryCard/ it comes from the backend
  const [statusCount, setStatusCount] = useState({
    completed: 0,
    pending: 0,
    canceled: 0,
    returned: 0,
    damaged: 0,
  });
  const [totalOrders, setTotalOrders] = useState(0);

  useEffect(() => {
    type StatusKey =
      | "completed"
      | "pending"
      | "canceled"
      | "returned"
      | "damaged";

    const counts: Record<StatusKey, number> = {
      completed: 0,
      pending: 0,
      canceled: 0,
      returned: 0,
      damaged: 0,
    };

    for (const order of orders) {
      const key = order.status.toLowerCase() as StatusKey;
      if (key in counts) {
        counts[key]++;
      }
    }

    setStatusCount(counts);
    setTotalOrders(orders.length);
  }, [orders]);

  //   const counts: Record<StatusKey, number> = {
  //     completed: 0,
  //     pending: 0,
  //     canceled: 0,
  //     returned: 0,
  //     damaged: 0,
  //   };
  
  //   for (const order of orders) {
  //     const key = order.status.toLowerCase() as StatusKey;
  //     if (key in counts) {
  //       counts[key]++;
  //     }
  //   }
  
  //   setStatusCount(counts);
  //   setTotalOrders(orders.length);
  // }, [orders]);
  
// just go with the link navigation by 
  const handleNewOrderClick = () => router.push("/order/create");
// 
  const handleDeleteOrder = (deletedOrder: Order) => {
    const key = deletedOrder.status.toLowerCase();
    setStatusCount((prev) => ({
      ...prev,
      [key]: Math.max(0, prev[key as keyof typeof prev] - 1),
    }));
    setTotalOrders((prev) => Math.max(0, prev - 1));
  }; //remove it , comes from the backend

  return (
    <div>
      <Navbar title="Orders" />
      <div className="p-8 pr-12">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-md font-semibold text-gray-800">Order Summary</h2>
          <Button
            className="bg-primary flex items-center gap-2 rounded-xl text-white"
            onClick={handleNewOrderClick}
          >
            <Plus />
            Create a New Order
          </Button>
        </div>

        <div className="mb-6 flex items-center justify-center gap-6">
          <DashboardSummaryCard
            icon={<SlHandbag className="text-[#7C3A1D]" size={24} />}
            stats={[
              {
                label: "All Orders",
                value: totalOrders,
                color: "text-blue-600",
              },
              {
                label: "Pending",
                value: statusCount.pending,
                color: "text-orange-600",
              },
              {
                label: "Completed",
                value: statusCount.completed,
                color: "text-green-600",
              },
            ]}
            filter={dateFilter}
            onFilterChange={(newDate) => {
              setDateFilter(newDate);
              const params = new URLSearchParams(searchParams);
              params.set("date", newDate);
              router.push(`?${params.toString()}`);
            }}
            className="w-full"
          />
          <DashboardSummaryCard
            icon={<SlHandbag className="text-[#7C3A1D]" size={24} />}
            stats={[
              {
                label: "Canceled",
                value: statusCount.canceled,
                color: "text-red-600",
              },
              {
                label: "Returned",
                value: statusCount.returned,
                color: "text-purple-600",
              },
              {
                label: "Damaged",
                value: statusCount.damaged,
                color: "text-black",
              },
            ]}
            filter={dateFilter}
            onFilterChange={(newDate) => {
              setDateFilter(newDate);
              const params = new URLSearchParams(searchParams);
              params.set("date", newDate);
              router.push(`?${params.toString()}`);
            }}
            className="w-full"
          />
          <DashboardSummaryCard
            icon={<ShoppingCart className="text-[#7C3A1D]" size={24} />}
            stats={[{ label: "Customers", value: 0, color: "text-gray-400" }]}
            filter={dateFilter}
            onFilterChange={(newDate) => {
              setDateFilter(newDate);
              const params = new URLSearchParams(searchParams);
              params.set("date", newDate);
              router.push(`?${params.toString()}`);
            }}
            className="w-1/2"
          />
        </div>
        {/* it should be inside the orderTable, remove it here and only show this if it is not searching  & filtering& no order */}
        {orders.length === 0 ? (
          <EmptyOrderState
            title="No Orders Yet?"
            description="Add products to your store and start selling to see orders here."
            buttonText="New Order"
            onNewOrderClick={handleNewOrderClick}
            icon={<FaBagShopping size={24} className="text-gray-400" />}
          />
        ) : (
          <OrderTable
            orders={orders}
            page={page}
            totalPages={totalPages}
            refetchOrders={refetch}
            isLoading={isLoading}
            isError={isError}
            onDeleteOrder={handleDeleteOrder}
          />
        )}
      </div>
    </div>
  );
};

export default OrderPage;
