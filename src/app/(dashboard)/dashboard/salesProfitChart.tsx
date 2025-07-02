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
import { CalendarDays } from "lucide-react";

const data = [
  { month: "Jan", sales: 52000, purchase: 54000 },
  { month: "Feb", sales: 49000, purchase: 58000 },
  { month: "Mar", sales: 53000, purchase: 47000 },
  { month: "Apr", sales: 45000, purchase: 37000 },
  { month: "May", sales: 47000, purchase: 45000 },
  { month: "Jun", sales: 27000, purchase: 23000 },
  { month: "Jul", sales: 1000, purchase: 2000 },
  { month: "Aug", sales: 2000, purchase: 1000 },
  { month: "Sep", sales: 1500, purchase: 1300 },
  { month: "Oct", sales: 1000, purchase: 500 },
];

export default function SalesPurchaseChart() {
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
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} barSize={12}>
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
      </div>
    </div>
  );
}
