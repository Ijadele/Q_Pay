"use client";

import { useState } from "react";
import { Calendar } from "@/components/ui/calendar";
import { addDays } from "date-fns";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";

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

  return (
    <div className="flex justify-end">
      <div className="p-4 border rounded-2xl mt-2 w-[320px] bg-white shadow-md">
        <p className="text-sm font-semibold mb-3">By Date</p>

        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-2">
            {["This Week", "Last Week", "This Month", "Last Month", "This Year", "Last Year"].map((label) => (
              <label key={label} className="flex items-center gap-2 text-sm text-gray-700">
                <input type="checkbox" className="accent-orange-500 w-4 h-4" /> {label}
              </label>
            ))}
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <p className="text-sm font-semibold">Date Range</p>
              <Switch
                checked={dateRangeEnabled}
                onCheckedChange={setDateRangeEnabled}
                className="data-[state=checked]:bg-orange-500"
              />
            </div>

            <div className="flex">
              <button
                className={`w-1/2 py-2 text-sm font-medium rounded-tl-lg border ${activeTab === "from" ? "bg-orange-500 text-white" : "bg-gray-100 text-gray-700"}`}
                onClick={() => setActiveTab("from")}
              >
                From
              </button>
              <button
                className={`w-1/2 py-2 text-sm font-medium rounded-tr-lg border ${activeTab === "to" ? "bg-orange-500 text-white" : "bg-gray-100 text-gray-700"}`}
                onClick={() => setActiveTab("to")}
              >
                To
              </button>
            </div>

            {dateRangeEnabled && (
              <Calendar
                mode="single"
                selected={activeTab === "from" ? selectedRange.from : selectedRange.to}
                onSelect={handleDateSelect}
                className="rounded-md border w-full"
              />
            )}
          </div>

          <Button 
            onClick={() => {
                updateQueryParam("from", selectedRange.from.toISOString());
                updateQueryParam("to", selectedRange.to.toISOString());
              }}
            className="w-full mt-2 bg-orange-500 text-white rounded-xl hover:bg-orange-600">
            Filter
          </Button>
        </div>
      </div>
    </div>
  );
};