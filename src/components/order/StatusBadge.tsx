import { Badge } from "@/components/ui/badge";

type StatusBadgeProps = {
  status: string;
};

const statusColorMap: Record<string, { bg: string; text: string }> = {
  completed: { bg: "bg-green-100", text: "text-green-700" },
  pending: { bg: "bg-orange-100", text: "text-orange-700" },
  canceled: { bg: "bg-red-100", text: "text-red-700" },
  returned: { bg: "bg-purple-100", text: "text-purple-700" },
  damaged: { bg: "bg-gray-200", text: "text-gray-800" },
};

export const StatusBadge = ({ status }: StatusBadgeProps) => {
  const key = status.toLowerCase();
  const { bg, text } = statusColorMap[key] || { bg: "bg-gray-100", text: "text-gray-700" };

  return <Badge className={`${bg} ${text} capitalize py-2 px-4 text-sm`}>{status}</Badge>;
};
