"use client";

import { Card, CardContent } from "@/components/ui/card";
import clsx from "clsx"; // Install with `npm i clsx` or `yarn add clsx`

// Type definition for inventory stats
type InventoryStat = {
  title: string;
  value: number;
  subtitle: string;
  extra?: string;
  extraLabel?: string;
  color: string;
};

// Mock Data
const stats: InventoryStat[] = [
  { title: "Categories", value: 0, subtitle: "Last 7 days", color: "text-blue-600" },
  { title: "Total Products", value: 0, subtitle: "Last 7 days", extra: "N0", extraLabel: "Revenue", color: "text-orange-500" },
  { title: "Top Selling", value: 0, subtitle: "Last 7 days", extra: "N0", extraLabel: "Cost", color: "text-purple-600" },
  { title: "Low Stocks", value: 0, subtitle: "Ordered", extra: "0", extraLabel: "Not in stock", color: "text-red-500" },
];

// Extracted Inventory Card Component
const InventoryStatCard: React.FC<{ stat: InventoryStat; isLast?: boolean }> = ({ stat, isLast }) => (
  <li className="flex-grow">
    <Card className={clsx("border-gray-200", !isLast && "border-r-2")}>
      <CardContent className="py-2 flex flex-col items-start text-left">
        <h3 className={clsx("text-sm font-semibold", stat.color)}>{stat.title}</h3>

        <div className="flex items-center justify-between w-full pr-10">
          {/* Left Side: Value and Subtitle */}
          <div>
            <p className="text-sm font-bold text-gray-800">{stat.value}</p>
            <p className="text-gray-500 text-xs">{stat.subtitle}</p>
          </div>

          {/* Right Side: Extra Details */}
          {(stat.extra || stat.extraLabel) && (
            <div className="text-right">
              {stat.extra && <p className="text-sm text-gray-700 font-bold">{stat.extra}</p>}
              {stat.extraLabel && <p className="text-gray-500 text-xs">{stat.extraLabel}</p>}
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  </li>
);

// Inventory Stats Component
const InventoryStats = () => {
  return (
    <section className="p-3 mt-12 ml-6 mr-18 bg-white rounded-xl shadow-md">
      <h2 className="text-lg font-semibold text-gray-800 mb-1">Overall Inventory</h2>
      <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-18">
        {stats.map((stat, index) => (
          <InventoryStatCard key={index} stat={stat} isLast={index === stats.length - 1} />
        ))}
      </ul>
    </section>
  );
};

export default InventoryStats;
