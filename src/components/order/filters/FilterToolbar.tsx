"use client";

import { Filter, RefreshCcw, ChevronDown } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { FilterByDate } from "./FilterByDate";
import { OrderTypeFilter } from "./OrderTypeFilter";
import { OrderStatusFilter } from "./OrderStatusFilter";
import { useCallback } from "react";
import { useRouter, useSearchParams } from "next/navigation";

export const FilterToolbar = ({
  toggleFilter,
  activeFilters,
}: {
  toggleFilter: (key: keyof typeof activeFilters) => void;
  activeFilters: {
    date: boolean;
    orderType: boolean;
    orderStatus: boolean;
    main: boolean;
  };
}) => {
  const router = useRouter();
  const searchParams = useSearchParams();

  const updateQueryParam = useCallback(
    (key: string, value: string | undefined) => {
      const params = new URLSearchParams(searchParams.toString());
      if (!value) {
        params.delete(key);
      } else {
        params.set(key, value);
      }
      router.push(`/order?${params.toString()}`);
    },
    [router, searchParams],
  );

  return (
    <div className="flex items-center justify-end">
      <div className="flex items-center justify-start divide-x overflow-hidden rounded-lg border bg-white py-1">
        <div className="flex items-center gap-2 px-4 py-2">
          <Filter size={18} />
        </div>
        <div className="flex items-center gap-2 border-r px-4 py-2">
          <span className="text-sm font-medium">Filter By</span>
        </div>

        {/* Date Filter Dropdown */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="ghost"
              className="flex items-center gap-2 px-4 py-2 text-sm"
            >
              Date
              <ChevronDown size={14} />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent
            side="bottom"
            align="start"
            sideOffset={4}
            className="w-full"
          >
            <FilterByDate updateQueryParam={updateQueryParam} />
          </DropdownMenuContent>
        </DropdownMenu>

        {/* Order Type Filter Dropdown */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="ghost"
              className="flex items-center gap-2 px-4 py-2 text-sm"
            >
              Order Type
              <ChevronDown size={14} />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent
            side="bottom"
            align="end"
            sideOffset={4}
            className="w-full"
          >
            <OrderTypeFilter updateQueryParam={updateQueryParam} />
          </DropdownMenuContent>
        </DropdownMenu>

        {/* Order Status Filter Dropdown */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="ghost"
              className="flex items-center gap-2 px-4 py-2 text-sm"
            >
              Order Status
              <ChevronDown size={14} />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent
            side="bottom"
            align="end"
            sideOffset={4}
            className="w-full"
          >
            <OrderStatusFilter updateQueryParam={updateQueryParam} />
          </DropdownMenuContent>
        </DropdownMenu>

        {/* Reset Filter Button */}
        <Button
          variant="ghost"
          className="flex items-center gap-2 px-4 py-2 text-sm text-red-500"
          onClick={() => toggleFilter("main")}
        >
          <RefreshCcw size={14} />
          Reset Filter
        </Button>
      </div>
    </div>
  );
};
