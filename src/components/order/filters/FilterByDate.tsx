"use client";

import { useState } from "react";
import { Calendar } from "@/components/ui/calendar";
import { addDays } from "date-fns";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import clsx from "clsx";

interface FilterByDateProps {
  updateQueryParam: (key: string, value: string) => void;
}

export const FilterByDate = ({ updateQueryParam }: FilterByDateProps) => {
  const [dateRangeEnabled, setDateRangeEnabled] = useState(true);
  const [selectedRange, setSelectedRange] = useState({
    from: new Date(),
    to: addDays(new Date(), 5),
  });

  const [activeTab, setActiveTab] = useState<"from" | "to">("from");

  const handleDateSelect = (date: Date | undefined) => {
    if (!date) return;
    setSelectedRange((prev) => ({
      ...prev,
      [activeTab]: date,
    }));
  };

  const presets = ["This Week", "Last Week", "This Month", "Last Month", "This Year", "Last Year"];

  return (
    <div className="flex justify-end">
      <div className="p-4 border rounded-2xl w-[320px] bg-white shadow-[0px_4px_10px_rgba(0,0,0,0.08)] space-y-4">
        <p className="text-sm font-semibold text-gray-800">By Date</p>

        {/* Checkboxes */}
        <div className="grid grid-cols-2 gap-2">
          {presets.map((label) => (
            <label key={label} className="flex items-center gap-2 text-sm text-gray-700">
              <input
                type="checkbox"
                className="appearance-none w-4 h-4 border border-gray-300 rounded-sm checked:bg-orange-500 checked:border-transparent focus:ring-0"
              />
              {label}
            </label>
          ))}
        </div>

        {/* Date Range */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <p className="text-sm font-semibold text-gray-800">Date Range</p>
            <Switch
              checked={dateRangeEnabled}
              onCheckedChange={setDateRangeEnabled}
              className="data-[state=checked]:bg-orange-500"
            />
          </div>

          {/* Tabs */}
          <div className="flex overflow-hidden border rounded-lg w-full">
            <button
              className={clsx(
                "w-1/2 py-2 text-sm font-medium transition-all duration-200",
                activeTab === "from"
                  ? "bg-orange-500 text-white"
                  : "bg-gray-100 text-gray-700"
              )}
              onClick={() => setActiveTab("from")}
            >
              From
            </button>
            <button
              className={clsx(
                "w-1/2 py-2 text-sm font-medium transition-all duration-200",
                activeTab === "to"
                  ? "bg-orange-500 text-white"
                  : "bg-gray-100 text-gray-700"
              )}
              onClick={() => setActiveTab("to")}
            >
              To
            </button>
          </div>

          {/* Calendar */}
          {dateRangeEnabled && (
            <Calendar
              mode="single"
              selected={activeTab === "from" ? selectedRange.from : selectedRange.to}
              onSelect={handleDateSelect}
              className="rounded-md border w-full"
            />
          )}
        </div>

        {/* Filter Button */}
        <Button
          onClick={() => {
            updateQueryParam("from", selectedRange.from.toISOString());
            updateQueryParam("to", selectedRange.to.toISOString());
          }}
          className="w-full mt-2 bg-orange-500 text-white rounded-xl hover:bg-orange-600"
        >
          Filter
        </Button>
      </div>
    </div>
  );
};