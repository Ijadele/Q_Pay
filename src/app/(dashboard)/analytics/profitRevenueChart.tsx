import { Card, CardContent } from "@/components/ui/card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { CalendarDays, ChevronDown, Loader2 } from "lucide-react";
import {
  LineChart,
  Line,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import { useState } from "react";
import { useGetAnalyticsStats } from "@/services/dashboard";

export default function ProfitRevenueChart() {
  const { data, isLoading, isError } = useGetAnalyticsStats();
  const [filter, setFilter] = useState("Weekly");

  const chartData = data?.data.map((item) => ({
    month: item.month,
    revenue: item.revenue,
    profit: item.profit,
  })) || [];

  return (
    <Card className="rounded-2xl p-4 shadow-md">
      <CardContent className="p-0">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-800">
            Profit & Revenue
          </h3>

          <DropdownMenu>
            <DropdownMenuTrigger className="border text-sm rounded-lg px-3 py-1.5 text-gray-600 flex items-center gap-1 bg-white">
              <CalendarDays size={16} /> {filter} <ChevronDown size={16} />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              {["Daily", "Weekly", "Monthly"].map((option) => (
                <DropdownMenuItem key={option} onClick={() => setFilter(option)}>
                  {option}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

      <div className="h-[280px] w-full">
          {isLoading ? (
            <div className="flex h-full items-center justify-center text-gray-500">
              <Loader2 className="h-8 w-8 animate-spin" />
            </div>
          ) : isError ? (
            <div className="flex h-full items-center justify-center text-red-500">
              Failed to load data
            </div>
          ) : (
        <ResponsiveContainer width="100%" height={280}>
          <LineChart data={chartData} margin={{ top: 10, right: 20, bottom: 10, left: 0 }}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} />
            <XAxis dataKey="month" tickLine={false} axisLine={false} />
            <YAxis tickFormatter={(value) => value.toLocaleString()} tickLine={false} axisLine={false} />
            <Tooltip
              formatter={(value: number) => value.toLocaleString()}
              contentStyle={{ borderRadius: 8, background: "#fff", borderColor: "#eee" }}
              labelFormatter={() => filter}
            />
            <Legend iconType="circle" verticalAlign="bottom" height={36} />
            <Line
              type="monotone"
              dataKey="revenue"
              stroke="#FF7A00"
              strokeWidth={3}
              dot={{ r: 4, fill: "#FF7A00" }}
            />
            <Line
              type="monotone"
              dataKey="profit"
              stroke="#F9DBAF"
              strokeWidth={3}
              dot={false}
            />
          </LineChart>
        </ResponsiveContainer>
          )}
      </div>
      </CardContent>
    </Card>
  );
}
