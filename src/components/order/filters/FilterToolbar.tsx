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

interface Filters {
  search: string;
  status: string;
  categoryIds: string;
  startDate: string;
  endDate: string;
  page: number;
}

interface FilterToolbarProps {
  filters: Filters;
  updateFilters: (updated: Partial<Filters>) => void;
}

export const FilterToolbar = ({
  filters,
  updateFilters,
}: FilterToolbarProps) => {
  const resetFilters = () => {
    updateFilters({
      search: "",
      status: "",
      categoryIds: "",
      startDate: "",
      endDate: "",
      page: 1,
    });
  };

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
            <FilterByDate filters={filters} updateFilters={updateFilters} />
          </DropdownMenuContent>
        </DropdownMenu>

        {/* Order Type Filter Dropdown */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="ghost"
              className="flex items-center gap-2 px-4 py-2 text-sm"
            >
              Category
              <ChevronDown size={14} />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent
            side="bottom"
            align="end"
            sideOffset={4}
            className="w-full"
          >
            <OrderTypeFilter filters={filters} updateFilters={updateFilters} />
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
            <OrderStatusFilter
              filters={filters}
              updateFilters={updateFilters}
            />
          </DropdownMenuContent>
        </DropdownMenu>

        {/* Reset Filter Button */}
        <Button
          variant="ghost"
          className="flex items-center gap-2 px-4 py-2 text-sm text-red-500"
          onClick={resetFilters}
        >
          <RefreshCcw size={14} />
          Reset Filter
        </Button>
      </div>
    </div>
  );
};
