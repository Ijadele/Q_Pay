"use client";

import { Button } from "@/components/ui/button";
import { useState } from "react";

interface OrderTypeFilterProps {
    updateQueryParam: (key: string, value: string) => void;
  }

export const OrderTypeFilter = ({ updateQueryParam }: OrderTypeFilterProps) =>{
    const [selectedTypes, setSelectedTypes] = useState<string[]>([]);

  const toggleType = (type: string) => {
    setSelectedTypes((prev) =>
      prev.includes(type) ? prev.filter((t) => t !== type) : [...prev, type]
    );
  };

  const applyFilter = () => {
    updateQueryParam("orderType", selectedTypes.join(","));
  };
    return (
        <div className="flex justify-end">
            <div className="p-4 border rounded-lg mt-2 w-1/2">
            <p className="text-sm font-medium mb-2">Select Order Type</p>
            <div className="grid grid-cols-3 gap-2 text-sm">
                {[
                "Health & Medicine", "Book & Stationary", "Services & Industry",
                "Fashion & Beauty", "Home & Living", "Electronics",
                "Mobile & Phone", "Accessories"
                ].map((type) => (
                <Button
                    key={type}
                    variant="outline"
                    className={`w-full ${selectedTypes.includes(type) ? "bg-orange-200" : ""} text-black border border-gray-300`}
                    onClick={() => toggleType}
                >
                    {type}
                </Button>
                ))}
            </div>
            <p className="text-xs text-gray-500 mt-4 py-2 border-b">*You can choose multiple Order types</p>
            <div className="flex items-center justify-center pt-3 pb-10">
                <Button onClick={applyFilter} className="bg-orange-500 text-white">Apply filter</Button>
            </div>
            </div>
        </div>
    );
};