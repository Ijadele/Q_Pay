// components/OrderActionMenu.tsx
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { PopoverClose } from "@radix-ui/react-popover";
import { EllipsisVertical, X } from "lucide-react";

interface OrderActionMenuProps {
  onEdit: () => void;
  onDelete: () => void;
  onView?: () => void; // Optional view action
}

export function OrderActionMenu({ onEdit, onDelete, onView }: OrderActionMenuProps) {
  return (
    <Popover>
      <PopoverTrigger asChild>
        <button className="hover:bg-muted rounded p-2">
          <EllipsisVertical size={14} className="text-muted-foreground" />
        </button>
      </PopoverTrigger>

      <PopoverContent
        align="center"
        side="right"
        sideOffset={10}
        className="w-40 rounded-xl border p-0 shadow-md"
      >
        <div className="flex items-center justify-between border-b px-4 py-2">
          <button
            onClick={onEdit}
            className="text-foreground w-full cursor-pointer px-0 text-left text-sm"
          >
            Edit
          </button>
          <PopoverClose asChild>
            <X className="text-muted-foreground h-4 w-4 cursor-pointer" />
          </PopoverClose>
        </div>

        {onView && (
          <button
            onClick={onView}
            className="text-foreground hover:bg-muted w-full cursor-pointer px-4 py-2 text-left text-sm"
          >
            View
          </button>
        )}
        
        <button
          onClick={onDelete}
          className="text-foreground hover:bg-muted w-full cursor-pointer px-4 py-2 text-left text-sm"
        >
          Delete
        </button>
      </PopoverContent>
    </Popover>
  );
}
