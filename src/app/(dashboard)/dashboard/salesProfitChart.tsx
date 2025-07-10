"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { Button } from "@/components/ui/button";
import { CalendarDays, Loader2 } from "lucide-react";
import { useGetDashboardStats } from "@/services/dashboard";


export default function SalesPurchaseChart() {
  const {data, isLoading, isError} = useGetDashboardStats();

  const chartData = data?.data?.map((item) => ({
    month: item.month,
    sales: item.sales,
    purchase: item.purchases,
  })) ?? [];

  return (
    <div className="rounded-2xl w-full border bg-white p-6 shadow-md">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-md font-semibold text-gray-800">Sales & Purchase</h2>
        <Button
          variant="outline"
          className="flex items-center gap-2 rounded-lg border-gray-300 px-3 text-sm text-gray-600"
        >
          <CalendarDays size={16} /> Monthly
        </Button>
      </div>

      <div className="h-[300px] w-full">
         {isLoading ? (
          <div className="flex h-full items-center justify-center text-gray-500">
            <Loader2 className="h-8 w-8 animate-spin" />
          </div>
        ) : isError ? (
          <div className="flex h-full items-center justify-center text-red-500">
            Failed to load data
          </div>
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData} barSize={12}>
              <CartesianGrid vertical={false} strokeDasharray="3 3" />
              <XAxis dataKey="month" tickLine={false} axisLine={false} />
              <YAxis tickLine={false} axisLine={false} tickFormatter={(v) => v.toLocaleString()} />
              <Tooltip
                contentStyle={{ borderRadius: 8 }}
                formatter={(value: number) => value.toLocaleString()}
              />
              <Legend
                verticalAlign="bottom"
                align="center"
                iconType="circle"
                wrapperStyle={{ paddingTop: 20 }}
              />
              <Bar
                dataKey="purchase"
                name="Purchase"
                fill="#F3D9C3"
                radius={[6, 6, 0, 0]}
              />
              <Bar
                dataKey="sales"
                name="Sales"
                fill="#FF7900"
                radius={[6, 6, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        )}
      </div>
    </div>
  );
}
