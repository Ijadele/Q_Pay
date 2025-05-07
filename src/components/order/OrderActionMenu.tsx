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
  }
  
  export function OrderActionMenu({ onEdit, onDelete }: OrderActionMenuProps) {
    return (
      <Popover>
        <PopoverTrigger asChild>
          <button className="p-2 hover:bg-muted rounded">
            <EllipsisVertical size={14} className="text-muted-foreground" />
          </button>
        </PopoverTrigger>
  
        <PopoverContent
          align="center"
          side="right"
          sideOffset={10}
          className="w-40 p-0 rounded-xl shadow-md border"
        >
          <div className="flex items-center justify-between px-4 py-2 border-b">
            <button
              onClick={onEdit}
              className="w-full cursor-pointer text-left px-0 text-sm text-foreground"
            >
              Edit
            </button>
            <PopoverClose asChild>
            <X
              className="w-4 h-4 cursor-pointer text-muted-foreground"
            />
            </PopoverClose>
          </div>
          <button
            onClick={onDelete}
            className="w-full cursor-pointer text-left px-4 py-2 text-sm text-foreground hover:bg-muted"
          >
            Delete
          </button>
        </PopoverContent>
      </Popover>
    );
  }  