"use client";

import { Card, CardContent } from "@/components/ui/card";
import { useGetProductStat } from "@/services/products/products";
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

// Extracted Inventory Card Component
const InventoryStatCard: React.FC<{
  stat: InventoryStat;
  isLast?: boolean;
}> = ({ stat, isLast }) => (
  <li className="flex-grow">
    <Card className={clsx("border-gray-200", !isLast && "border-r-2")}>
      <CardContent className="flex flex-col items-start gap-2 py-2 text-left">
        <h3 className={clsx("text-sm font-semibold", stat.color)}>
          {stat.title}
        </h3>

        <div className="flex w-full items-center justify-between pr-10">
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
  const { data: productStat } = useGetProductStat();

  return (
    <section className="w-full rounded-xl bg-white px-6 py-3 shadow-md">
      <h2 className="mb-1 text-lg font-semibold text-gray-800">
        Overall Inventory
      </h2>
      <ul className="grid grid-cols-1 gap-18 sm:grid-cols-2 lg:grid-cols-4">
        <InventoryStatCard
          stat={{
            title: "Categories",
            value: productStat?.categories.count || 0,
            subtitle: productStat?.categories.period || "Last 7 days",
            color: "text-blue-600",
          }}
        />
        <InventoryStatCard
          stat={{
            title: "Total Products",
            value: productStat?.totalProducts.count || 0,
            subtitle: productStat?.totalProducts.period || "Last 7 days",
            extra:
              productStat?.totalProducts.revenue?.toLocaleString("en-NG", {
                style: "currency",
                currency: "NGN",
              }) || "₦0",
            extraLabel: "Revenue",
            color: "text-orange-500",
          }}
        />
        <InventoryStatCard
          stat={{
            title: "Top Selling",
            value: productStat?.topSelling.count || 0,
            subtitle: productStat?.topSelling.period || "Last 7 days",
            extra:
              productStat?.topSelling.cost.toLocaleString("en-NG", {
                style: "currency",
                currency: "NGN",
              }) || "₦0",
            extraLabel: "Revenue",
            color: "text-orange-500",
          }}
        />
        <InventoryStatCard
          stat={{
            title: "Low Stocks",
            value: productStat?.lowStocks.ordered || 0,
            subtitle: "Ordered",
            extra: productStat?.lowStocks.notInStock.toString(),
            extraLabel: "Not In Stock",
            color: "text-orange-500",
          }}
        />
      </ul>
    </section>
  );
};

export default InventoryStats;
