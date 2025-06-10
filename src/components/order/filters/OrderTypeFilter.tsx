"use client";

import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";

interface Filters {
  search: string;
  status: string;
  type: string;
  startDate: string;
  endDate: string;
  page: number;
}

interface OrderTypeFilterProps {
  filters: Filters;
  updateFilters: (updated: Partial<Filters>) => void;
}

export const OrderTypeFilter = ({ filters, updateFilters }: OrderTypeFilterProps) =>{
    const [selectedTypes, setSelectedTypes] = useState<string[]>([]);

    // Sync state with filters on open
    useEffect(() => {
      if (filters.type) {
        setSelectedTypes(filters.type.split(","));
      } else {
        setSelectedTypes([]);
      }
    }, [filters.type]);

  const toggleType = (type: string) => {
    setSelectedTypes((prev) =>
      prev.includes(type) ? prev.filter((t) => t !== type) : [...prev, type]
    );
  };

  const applyFilter = () => {
    updateFilters({
      type: selectedTypes.join(","),
      page: 1, // Reset pagination on filter change
    });
  };

    return (
        <div className="flex justify-end">
            <div className="p-4 border rounded-lg w-full">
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
                    onClick={() => toggleType(type)}
                >
                    {type}
                </Button>
                ))}
            </div>
            <p className="text-xs text-gray-500 mt-4 py-2 border-t">*You can choose multiple Order types</p>
            <div className="flex items-center justify-center pt-3 pb-10">
                <Button onClick={(e) => {
                  e.stopPropagation();
                  applyFilter();
                }}
                className="bg-orange-500 text-white">Apply filter</Button>
            </div>
            </div>
        </div>
    );
};