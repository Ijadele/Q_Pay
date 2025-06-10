// // File: components/order/BulkEditOrderStatusDialog.tsx
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select";
import { useState } from "react";

export type BulkEditOrderStatusDialogProps = {
  open: boolean;
  onClose: () => void;
  onUpdate: (status: string) => void;
  selectedIds: string[]; // ✅ Add this line
};

export const BulkEditOrderStatusDialog = ({
  open,
  onClose,
  onUpdate,
  selectedIds,
}: BulkEditOrderStatusDialogProps) => {
  const [status, setStatus] = useState("");

  const handleUpdate = () => {
    if (!status) return;
    onUpdate(status);   // Call parent handler
    onClose();          // Close modal after update
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Update Status for {selectedIds.length} Orders</DialogTitle>
        </DialogHeader>
        <Select onValueChange={setStatus}>
          <SelectTrigger>
            <SelectValue placeholder="Select status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="pending">Pending</SelectItem>
            <SelectItem value="completed">Completed</SelectItem>
            <SelectItem value="cancelled">Cancelled</SelectItem>
          </SelectContent>
        </Select>
        <DialogFooter>
          <Button onClick={handleUpdate} disabled={!status}>
            Update
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
