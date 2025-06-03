// "use client";

// import { useEffect, useState } from "react";
// import { Calendar } from "@/components/ui/calendar";
// import { addDays } from "date-fns";
// import { Button } from "@/components/ui/button";
// import { Switch } from "@/components/ui/switch";
// import clsx from "clsx";

// interface Filters {
//   search: string;
//   status: string;
//   type: string;
//   page: number;
//   startDate: string;
//   endDate: string;
// }

// interface FilterByDateProps {
//   filters: Filters;
//   updateFilters: (updated: Partial<Filters>) => void;
// }

// export const FilterByDate = ({filters, updateFilters }: FilterByDateProps) => {
//   const [dateRangeEnabled, setDateRangeEnabled] = useState(true);
//   const [selectedRange, setSelectedRange] = useState({
//     startDate: new Date(),
//     endDate: addDays(new Date(), 5),
//   });

//   const [activeTab, setActiveTab] = useState<"startDate" | "endDate">("startDate");

//   const presets = ["This Week", "Last Week", "This Month", "Last Month", "This Year", "Last Year"];

//   // Sync with external filter values
//   useEffect(() => {
//     if (filters.startDate || filters.endDate) {
//       setSelectedRange({
//         startDate: filters.startDate ? new Date(filters.startDate) : new Date(),
//         endDate: filters.endDate ? new Date(filters.endDate) : addDays(new Date(), 5),
//       });
//     }
//   }, [filters.startDate, filters.endDate]);
  
//   const handleDateSelect = (date: Date | undefined) => {
//     if (!date) return;
//     setSelectedRange((prev) => ({
//       ...prev,
//       [activeTab]: date,
//     }));
//   };

//   const applyDateFilter = () => {
//     updateFilters({
//       startDate: selectedRange.startDate.toISOString(),
//       endDate: selectedRange.endDate.toISOString(),
//       page: 1,
//     });
//   };

//   return (
//     <div className="flex justify-end">
//       <div className="p-4 border rounded-2xl w-[320px] bg-white shadow-[0px_4px_10px_rgba(0,0,0,0.08)] space-y-4">
//         <p className="text-sm font-semibold text-gray-800">By Date</p>

//         {/* Checkboxes */}
//         <div className="grid grid-cols-2 gap-2">
//           {presets.map((label) => (
//             <label key={label} className="flex items-center gap-2 text-sm text-gray-700">
//               <input
//                 type="checkbox"
//                 className="appearance-none w-4 h-4 border border-gray-300 rounded-sm checked:bg-orange-500 checked:border-transparent focus:ring-0"
//               />
//               {label}
//             </label>
//           ))}
//         </div>

//         {/* Date Range */}
//         <div className="space-y-2">
//           <div className="flex items-center justify-between">
//             <p className="text-sm font-semibold text-gray-800">Date Range</p>
//             <Switch
//               checked={dateRangeEnabled}
//               onCheckedChange={setDateRangeEnabled}
//               className="data-[state=checked]:bg-orange-500"
//             />
//           </div>

//           {/* Tabs */}
//           <div className="flex overflow-hidden border rounded-lg w-full">
//             <button
//               className={clsx(
//                 "w-1/2 py-2 text-sm font-medium transition-all duration-200",
//                 activeTab === "startDate"
//                   ? "bg-orange-500 text-white"
//                   : "bg-gray-100 text-gray-700"
//               )}
//               onClick={() => setActiveTab("startDate")}
//             >
//               From
//             </button>
//             <button
//               className={clsx(
//                 "w-1/2 py-2 text-sm font-medium transition-all duration-200",
//                 activeTab === "endDate"
//                   ? "bg-orange-500 text-white"
//                   : "bg-gray-100 text-gray-700"
//               )}
//               onClick={() => setActiveTab("endDate")}
//             >
//               To
//             </button>
//           </div>

//           {/* Calendar */}
//           {dateRangeEnabled && (
//             <Calendar
//               mode="single"
//               selected={activeTab === "startDate" ? selectedRange.startDate : selectedRange.endDate}
//               onSelect={handleDateSelect}
//               className="rounded-md border w-full"
//             />
//           )}
//         </div>

//         {/* Filter Button */}
//         <Button
//           onClick={(e) => {
//             e.stopPropagation();
//             applyDateFilter();
//           }}
//           className="w-full mt-2 bg-orange-500 text-white rounded-xl hover:bg-orange-600"
//         >
//           Filter
//         </Button>
//       </div>
//     </div>
//   );
// };

"use client";

import { useEffect, useState } from "react";
import { addDays } from "date-fns";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import clsx from "clsx";
import { DateRange, RangeKeyDict } from "react-date-range";
import "react-date-range/dist/styles.css";
import "react-date-range/dist/theme/default.css";
import { Month } from "react-day-picker";

interface Filters {
  search: string;
  status: string;
  type: string;
  page: number;
  startDate: string;
  endDate: string;
}

interface FilterByDateProps {
  filters: Filters;
  updateFilters: (updated: Partial<Filters>) => void;
}

export const FilterByDate = ({ filters, updateFilters }: FilterByDateProps) => {
  const [dateRangeEnabled, setDateRangeEnabled] = useState(true);
  const [activeTab, setActiveTab] = useState<"startDate" | "endDate">("startDate");

  const [selectedRange, setSelectedRange] = useState<{
    startDate: Date | undefined;
    endDate: Date | undefined;
    key: string;
  }>({
    startDate: new Date(),
    endDate: addDays(new Date(), 5),
    key: "selection",
  });

  const presets = [
    "This Week",
    "Last Week",
    "This Month",
    "Last Month",
    "This Year",
    "Last Year",
  ];

  // Sync with external filters
  useEffect(() => {
    setSelectedRange({
      startDate: filters.startDate ? new Date(filters.startDate) : new Date(),
      endDate: filters.endDate ? new Date(filters.endDate) : addDays(new Date(), 5),
      key: "selection",
    });
  }, [filters.startDate, filters.endDate]);

  const handleRangeChange = (item: RangeKeyDict) => {
    const range = item.selection;
    setSelectedRange({
      startDate: range.startDate,
      endDate: range.endDate,
      key: "selection",
    });
  };

  const applyDateFilter = () => {
    if (!selectedRange.startDate || !selectedRange.endDate) return;

    updateFilters({
      startDate: selectedRange.startDate.toISOString(),
      endDate: selectedRange.endDate.toISOString(),
      page: 1,
    });
  };

  return (
    <div className="flex justify-end">
      <div className="p-4 border rounded-2xl w-[320px] bg-white shadow-[0px_4px_10px_rgba(0,0,0,0.08)] space-y-4">
        <p className="text-sm font-semibold text-gray-800">By Date</p>

        {/* Preset checkboxes (non-functional placeholder) */}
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

        {/* Date Range Toggle */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <p className="text-sm font-semibold text-gray-800">Date Range</p>
            <Switch
              checked={dateRangeEnabled}
              onCheckedChange={setDateRangeEnabled}
              className="data-[state=checked]:bg-orange-500"
            />
          </div>

          {/* Tabs for From / To */}
          <div className="flex overflow-hidden border rounded-lg w-full">
            <button
              className={clsx(
                "w-1/2 py-2 text-sm font-medium transition-all duration-200",
                activeTab === "startDate"
                  ? "bg-orange-500 text-white"
                  : "bg-gray-100 text-gray-700"
              )}
              onClick={() => setActiveTab("startDate")}
            >
              From
            </button>
            <button
              className={clsx(
                "w-1/2 py-2 text-sm font-medium transition-all duration-200",
                activeTab === "endDate"
                  ? "bg-orange-500 text-white"
                  : "bg-gray-100 text-gray-700"
              )}
              onClick={() => setActiveTab("endDate")}
            >
              To
            </button>
          </div>

          {/* Calendar */}
          {dateRangeEnabled && (
            <DateRange
              ranges={[selectedRange]}
              onChange={handleRangeChange}
              moveRangeOnFirstSelection={false}
              rangeColors={["#E9C7AE"]} // Tailwind orange-500
              // className="w-full rounded-md border"
              classNames={{
                    calendarWrapper: "w-full",        // wrapper around calendar
                    month: "rounded-md border w-0 bg-[#F4F5FA]",       // individual month container
                    day: "bg-orange-500 text-black",       // day cells
                    daySelected: "bg-orange-500 text-white", // selected day
                    dayNumber: "text-black",
              }}
            />
          )}
        </div>

        {/* Apply Button */}
        <Button
          onClick={(e) => {
            e.stopPropagation();
            applyDateFilter();
          }}
          className="w-full mt-2 bg-orange-500 text-white rounded-xl hover:bg-orange-600"
        >
          Filter
        </Button>
      </div>
    </div>
  );
};
