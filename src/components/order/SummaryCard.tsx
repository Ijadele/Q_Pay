import { Card, CardContent } from "@/components/ui/card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ChevronDown } from "lucide-react";
import { ReactNode } from "react";

// Types for stats and component props
type SummaryItem = {
  label: string;
  value: number | string;
  color: string;
};

type DashboardSummaryCardProps = {
  icon: ReactNode;
  stats: SummaryItem[];
  filter: string;
  onFilterChange: (filter: string) => void;
  className?: string;
};

// find the best way practices to use the status count here
export default function DashboardSummaryCard({
  icon,
  stats,
  filter,
  onFilterChange,
  className,
}: DashboardSummaryCardProps) {
  return (
    <Card className={`rounded-2xl shadow-md p-4 ${className ?? ''}`}>
      <CardContent className="p-0 flex flex-col gap-4">
        {/* Header with icon and filter dropdown */}
        <div className="flex justify-between items-start">
          <div className="bg-[#F3D9C3] rounded-xl p-2">{icon}</div>

          <DropdownMenu>
            <DropdownMenuTrigger className="text-sm text-gray-500 flex items-center gap-1 focus:outline-none">
              {filter} <ChevronDown size={18} />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              {["Today", "This Week", "This Month"].map((option) => (
                <DropdownMenuItem
                  key={option}
                  onClick={() => onFilterChange(option)}
                >
                  {option}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        {/* Summary stats */}
        <div
          className={`grid gap-3 ${
            stats.length === 1
              ? "grid-cols-1"
              : stats.length === 2
              ? "grid-cols-2"
              : "grid-cols-3"
          }`}
        >
          {stats.map((item, index) => (
            <div 
              key={index}>
              <div className={`text-sm font-medium ${item.color}`}>{item.label}</div>
              <div className="text-black text-lg font-semibold">{item.value}</div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
