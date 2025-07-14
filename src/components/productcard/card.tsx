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
  {
    title: "Total Products",
    value: 0,
    subtitle: "Last 7 days",
    extra: "N0",
    extraLabel: "Revenue",
    color: "text-orange-600",
  },
  {
    title: "Top Selling",
    value: 0,
    subtitle: "Last 7 days",
    extra: "N0",
    extraLabel: "Cost",
    color: "text-green-600",
  },
  {
    title: "Low Stocks",
    value: 0,
    subtitle: "Ordered",
    extra: "0",
    extraLabel: "Not in stock",
    color: "text-red-600",
  },
];

// Extracted Inventory Card Component
const InventoryStatCard: React.FC<{
  stat: InventoryStat;
}> = ({ stat }) => (
  <li className="flex-grow">
    <Card className={clsx("border-gray-200 px-8 py-4 rounded hover:shadow-md transition-all duration-200 shadow-sm")}>
      <CardContent className="flex flex-col items-start gap-2 py-2 text-left">
        <h3 className={clsx("text-sm font-semibold w-full text-center", stat.color)}>
          {stat.title}
        </h3>

        <div className="flex w-full items-center justify-between">
          {/* Left Side: Value and Subtitle */}
          <div className="space-y-2">
            <p className="text-sm font-bold text-gray-800">{stat.value}</p>
            <p className="text-xs text-gray-500">{stat.subtitle}</p>
          </div>

          {/* Right Side: Extra Details */}
          {(stat.extra || stat.extraLabel) && (
            <div className="space-y-2 text-right">
              {stat.extra && (
                <p className="text-sm font-bold text-gray-700">{stat.extra}</p>
              )}
              {stat.extraLabel && (
                <p className="text-xs text-gray-500">{stat.extraLabel}</p>
              )}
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
    <section className="">
      {/* <h2 className="mb-1 text-lg font-semibold text-gray-800">
        Overall Inventory
      </h2> */}
      <ul className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {stats.map((stat, index) => (
          <InventoryStatCard
            key={index}
            stat={stat}
            // isLast={index === stats.length - 1}
          />
        ))}
      </ul>
    </section>
  );
};

export default InventoryStats;
