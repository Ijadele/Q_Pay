"use client";
import { Card, CardContent } from "@/components/ui/card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useGetOrderDashboardStats } from "@/services/order";
import { ChevronDown } from "lucide-react";
import { ReactNode, useEffect, useState } from "react";

// Types
type SummaryItem = {
  label: string;
  value: number | string;
  color: string;
};

type DashboardCardType = "orders" | "others" | "customers";

type DashboardSummaryCardProps = {
  icon: ReactNode;
  className?: string;
  cardType: DashboardCardType;
  refetchDashboardStats?: number;
};

export default function DashboardSummaryCard({
  icon,
  className,
  cardType,
  refetchDashboardStats,
}: DashboardSummaryCardProps) {
  const [filter, setFilter] = useState<"Today" | "This Week" | "This Month" | "Last Month">("Today");
  const [dashboardTrigger, setDashboardTrigger] = useState(0);

  const { data: stats, isLoading, refetch } = useGetOrderDashboardStats(filter, dashboardTrigger);

  useEffect(() => {
    refetch();
  }, [filter, refetchDashboardStats]);

  const getSummaryStats = (): SummaryItem[] => {
    if (!stats) return [];

    switch (cardType) {
      case "orders":
        return [
          { label: "All Orders", value: stats.allOrders, color: "text-blue-600" },
          { label: "Pending", value: stats.pending, color: "text-orange-600" },
          { label: "Completed", value: stats.completed, color: "text-green-600" },
        ];
      case "others":
        return [
          { label: "Canceled", value: stats.canceled, color: "text-red-600" },
          { label: "Returned", value: stats.returned, color: "text-purple-600" },
          { label: "Damaged", value: stats.damaged, color: "text-black" },
        ];
      case "customers":
        return [
          { label: "Customers", value: stats.customers, color: "text-gray-400" },
        ];
      default:
        return [];
    }
  };

  const summaryStats = getSummaryStats();

  return (
    <Card className={`rounded-2xl shadow-md p-4 ${className ?? ""}`}>
      <CardContent className="p-0 flex flex-col gap-4">
        {/* Header */}
        <div className="flex justify-between items-start">
          <div className="bg-[#F3D9C3] rounded-xl p-2">{icon}</div>

          <DropdownMenu>
            <DropdownMenuTrigger className="text-sm text-gray-500 flex items-center gap-1 focus:outline-none">
              {filter} <ChevronDown size={18} />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              {["Today", "This Week", "This Month"].map((option) => (
                <DropdownMenuItem
                  key={option}
                  onClick={() => setFilter(option as typeof filter)}
                >
                  {option}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        {/* Stats Grid */}
        <div
          className={`grid gap-3 ${
            summaryStats.length === 1
              ? "grid-cols-1"
              : summaryStats.length === 2
              ? "grid-cols-2"
              : "grid-cols-3"
          }`}
        >
          {summaryStats.map((item, index) => (
            <div key={index}>
              <div className={`text-sm font-medium ${item.color}`}>
                {item.label}
              </div>
              <div className="text-black text-lg font-semibold">
                {isLoading ? "..." : item.value}
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
