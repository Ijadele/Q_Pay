"use client";

import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";

interface Filters {
  search: string;
  status: string;
  categoryIds: string;
  startDate: string;
  endDate: string;
  page: number;
}

interface OrderStatusFilterProps {
  filters: Filters;
  updateFilters: (updated: Partial<Filters>) => void;
}

// Label ↔️ Value mapping
const STATUS_LABELS = [
  { label: "Completed", value: "completed" },
  { label: "Pending", value: "pending" },
  { label: "Cancelled", value: "cancelled" },
];
    
export const OrderStatusFilter = ({ filters, updateFilters}: OrderStatusFilterProps) =>{
    const [selectedStatuses, setSelectedStatuses] = useState<string[]>([]);

      // Sync internal state from external filters when dropdown is opened
  useEffect(() => {
    if (filters.status) {
      setSelectedStatuses(filters.status.split(",").map(s => s.trim()));
    } else {
      setSelectedStatuses([]);
    }
  }, [filters.status]);
    
    const toggleStatus = (status: string) => {
        setSelectedStatuses((prev) =>
          prev.includes(status) ? prev.filter((s) => s !== status) : [...prev, status]
        );
      };
    
    const applyFilter = () => {
        updateFilters({
            status: selectedStatuses.join(", "),
            page: 1, // Reset pagination
        });
      };
    return (
        <div className="flex justify-end">
            <div className="p-4 border rounded-lg w-full">
            <p className="text-sm font-medium mb-2">Select Order Status</p>
            <div className="grid grid-cols-3 gap-2 text-sm">
                {STATUS_LABELS.map(({ label, value }) => (
                <Button
                    key={value}
                    variant="outline"
                    className={`w-full ${selectedStatuses.includes(value) ? "bg-orange-500" : ""} text-black border border-gray-300`}
                    onClick={() => toggleStatus(value)}
                >
                    {label}
                </Button>
                ))}
            </div>
            <p className="text-xs text-gray-500 mt-4 py-2 border-t">*You can choose multiple statuses</p>
            <div className="flex items-center justify-center pt-3 pb-10">
                <Button onClick={(e) => {
                    e.stopPropagation();
                    applyFilter()}} 
                    className="bg-orange-500 text-white">Apply filter</Button>
            </div>
            </div>
        </div>
    );
};
