"use client";

import { Button } from "@/components/ui/button";
import { useState } from "react";

interface OrderStatusFilterProps {
    updateQueryParam: (key: string, value: string) => void;
  }
    
export const OrderStatusFilter = ({ updateQueryParam }: OrderStatusFilterProps) =>{
    const [selectedStatuses, setSelectedStatuses] = useState<string[]>([]);
    
    const toggleStatus = (status: string) => {
        setSelectedStatuses((prev) =>
          prev.includes(status) ? prev.filter((s) => s !== status) : [...prev, status]
        );
      };
    
    const applyFilter = () => {
        updateQueryParam("orderStatus", selectedStatuses.join(","));
      };
    return (
        <div className="flex justify-end">
            <div className="p-4 border rounded-lg w-full">
            <p className="text-sm font-medium mb-2">Select Order Status</p>
            <div className="grid grid-cols-3 gap-2 text-sm">
                {["Completed", "Pending", "Cancelled"].map((status) => (
                <Button
                    key={status}
                    variant="outline"
                    className={`w-full ${selectedStatuses.includes(status) ? "bg-orange-200" : ""} text-black border border-gray-300`}
                    onClick={() => toggleStatus(status)}
                >
                    {status}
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
