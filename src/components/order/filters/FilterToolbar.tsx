"use client";

import { Filter, RefreshCcw, ChevronDown } from "lucide-react";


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
  }) => (
  <div className="flex items-center justify-end pt-2">
    <div className="py-1 flex items-center justify-start border rounded-lg divide-x overflow-hidden">
      <div className="flex items-center gap-2 px-4 py-2">
        <Filter size={18} />
      </div>
      <div className="flex items-center gap-2 px-4 py-2 border-r">
        <span className="font-medium text-sm">Filter By</span>
      </div>
      {[
        { label: "Date", key: "date" },
        { label: "Order Type", key: "orderType" },
        { label: "Order Status", key: "orderStatus" },
      ].map((item) => (
        <button
          key={item.key}
          className="flex items-center font-medium text-sm gap-2 px-4 py-2 hover:bg-gray-100"
          onClick={() => toggleFilter(item.key as keyof typeof activeFilters)}
        >
          {item.label} <ChevronDown size={14} />
        </button>
      ))}
      <button
        className="flex items-center gap-2 px-4 py-2 text-red-500 hover:bg-gray-100"
        onClick={() => toggleFilter("main")}
      >
        <RefreshCcw size={14} /> Reset Filter
      </button>
    </div>
  </div>
);