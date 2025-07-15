"use client";

import { Button } from "@/components/ui/button";
import { useGetCategories } from "@/services/products/category";
// import { useGetCategories } from "@/services/products/category";
import { useEffect, useState } from "react";

interface Filters {
  search: string;
  status: string;
  categoryIds: string;
  startDate: string;
  endDate: string;
  page: number;
}

interface OrderTypeFilterProps {
  filters: Filters;
  updateFilters: (updated: Partial<Filters>) => void;
}

export const OrderTypeFilter = ({
  filters,
  updateFilters,
}: OrderTypeFilterProps) => {
  const [selectedTypes, setSelectedTypes] = useState<string[]>([]);

  const { data: categories } = useGetCategories();

  // Sync state with filters on open
  useEffect(() => {
    if (filters.categoryIds) {
      setSelectedTypes(filters.categoryIds.split(","));
    } else {
      setSelectedTypes([]);
    }
  }, [filters.categoryIds]);

  const toggleType = (type: string) => {
    setSelectedTypes((prev) =>
      prev.includes(type) ? prev.filter((t) => t !== type) : [...prev, type],
    );
  };

  const applyFilter = () => {
    updateFilters({
      categoryIds: selectedTypes.join(","),
      page: 1, // Reset pagination on filter change
    });
  };

  return (
    <div className="flex justify-end">
      <div className="w-full rounded-lg border p-4">
        <p className="mb-2 text-sm font-medium">Select Category</p>
        <div className="grid grid-cols-3 gap-2 text-sm">
          {categories?.category.map((cat) => (
            <Button
              key={cat.id}
              variant="outline"
              className={`w-full ${selectedTypes.includes(cat.id) ? "bg-orange-200" : ""} border border-gray-300 text-black`}
              onClick={() => toggleType(cat.id)}
            >
              {cat.name}
            </Button>
          ))}
        </div>
        <p className="mt-4 border-t py-2 text-xs text-gray-500">
          *You can choose multiple categories
        </p>
        <div className="flex items-center justify-center pt-3 pb-10">
          <Button
            onClick={(e) => {
              e.stopPropagation();
              applyFilter();
            }}
            className="bg-orange-500 text-white"
          >
            Apply filter
          </Button>
        </div>
      </div>
    </div>
  );
};
