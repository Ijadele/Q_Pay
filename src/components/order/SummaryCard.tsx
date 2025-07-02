"use client";

import { useState, ReactNode, useEffect, useMemo } from "react";
import { Card, CardContent } from "@/components/ui/card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ChevronDown } from "lucide-react";
import { getDateRangeFromFilter } from "@/lib/date-utils";

export type SummaryItem = {
  label: string;
  value: number | string;
  color: string;
};

export type DashboardSummaryCardProps = {
  summaryStats: SummaryItem[];
  title?: string;
  showFilter?: boolean;
  icon?: ReactNode;
  className?: string;
  onFilterChange?: (range: { startDate: string; endDate: string }) => void;
};

export type FilterOption = "Today" | "This Week" | "This Month" | "Last Month";

export default function DashboardSummaryCard({
  summaryStats,
  title,
  showFilter = false,
  icon,
  className,
  onFilterChange,
}: DashboardSummaryCardProps) {
  const [filter, setFilter] = useState<FilterOption>("Today");

   const dateRange = useMemo(() => getDateRangeFromFilter(filter), [filter]);

  useEffect(() => {
    if (onFilterChange) {
      onFilterChange(dateRange);
    }
  }, [dateRange, onFilterChange]);

  return (
    <Card className={`rounded-2xl p-4 shadow-md ${className ?? ""}`}>
      <CardContent className="flex flex-col gap-4 p-0">
        {/* Header */}
        {(icon || title || showFilter) && (
          <div className={`
            flex items-start
            ${!icon && !title && showFilter ? "justify-end" : "justify-between"}
          `}
          >
            {/* Show icon OR title */}
            {icon ? (
                <div className="rounded-xl bg-[#F3D9C3] p-2 min-w-[40px] min-h-[40px] flex items-center justify-center">
                  {icon}
                </div>
              ) : title ? (
                <h3 className="text-sm font-semibold text-gray-700">{title}</h3>
              ) : null}

            {/* Optional filter */}
            {showFilter && (
              <DropdownMenu>
                <DropdownMenuTrigger className="flex items-center gap-1 text-sm text-gray-500 focus:outline-none">
                  {filter} <ChevronDown size={18} />
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  {["Today", "This Week", "This Month", "Last Month"].map((option) => (
                    <DropdownMenuItem
                      key={option}
                      onClick={() => setFilter(option as typeof filter)}
                    >
                      {option}
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
            )}
          </div>
        )}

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
              <div className={`text-sm font-medium ${item.color}`}>{item.label}</div>
              <div className="text-lg font-semibold text-black">{item.value}</div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}