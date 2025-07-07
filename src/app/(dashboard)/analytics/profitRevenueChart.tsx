import { Card, CardContent } from "@/components/ui/card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { CalendarDays, ChevronDown } from "lucide-react";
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

const chartData = [
  { month: "Jun", revenue: 24000, profit: 40000 },
  { month: "Jul", revenue: 37000, profit: 35000 },
  { month: "Aug", revenue: 33000, profit: 47000 },
  { month: "Sep", revenue: 59000, profit: 59000 },
  { month: "Oct", revenue: 67000, profit: 53000 },
  { month: "Nov", revenue: 51000, profit: 40000 },
  { month: "Dec", revenue: 43000, profit: 39000 },
];

export default function ProfitRevenueChart() {
  const [filter, setFilter] = useState("Weekly");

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

        <ResponsiveContainer width="100%" height={280}>
          <LineChart data={chartData} margin={{ top: 10, right: 20, bottom: 10, left: 0 }}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} />
            <XAxis dataKey="month" tickLine={false} axisLine={false} />
            <YAxis tickFormatter={(value) => value.toLocaleString()} tickLine={false} axisLine={false} />
            <Tooltip
              formatter={(value: number) => value.toLocaleString()}
              contentStyle={{ borderRadius: 8, background: "#fff", borderColor: "#eee" }}
              labelFormatter={(label) => `This Week`}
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
      </CardContent>
    </Card>
  );
}
