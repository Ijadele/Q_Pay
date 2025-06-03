"use client";

import { useState, useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import clsx from "clsx";

interface EditOrderStatusDialogProps {
  open: boolean;
  onClose: () => void;
  currentStatus: string;
  onUpdate: (newStatus: string) => void;
}

const STATUSES = [
  { label: "Completed", value: "completed" },
  { label: "Pending", value: "pending" },
  { label: "Returned", value: "returned" },
  {label: "Cancelled", value: "canceled"},
];

export const EditOrderStatusDialog = ({
  open,
  onClose,
  currentStatus,
  onUpdate,
}: EditOrderStatusDialogProps) => {
  const [selectedStatus, setSelectedStatus] = useState(currentStatus);

  useEffect(() => {
    setSelectedStatus(currentStatus);
  }, [currentStatus, open]);

  const handleChange = () => {
    if (selectedStatus !== currentStatus) {
      onUpdate(selectedStatus);
    }
    onClose();
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="rounded-2xl px-6 py-6 w-full max-w-sm">
        <DialogHeader>
          <DialogTitle className="text-lg text-gray-900 font-semibold mb-4">
            Edit Order Status
          </DialogTitle>
        </DialogHeader>

        <div className="flex items-center justify-between gap-2 mb-4">
          {STATUSES.map(({ label, value }) => (
            <button
              key={value}
              onClick={() => setSelectedStatus(value)}
              className={clsx(
                "flex-1 py-2 rounded-full text-sm font-medium border transition",
                selectedStatus === value
                  ? "bg-orange-500 text-white border-orange-500"
                  : "bg-white text-black border-gray-300 hover:bg-gray-100"
              )}
            >
              {label}
            </button>
          ))}
        </div>

        <hr className="my-4" />

        <Button
          onClick={handleChange}
          className="w-1/2 m-auto bg-orange-500 text-white rounded-xl hover:bg-orange-600"
        >
          Change Status
        </Button>
      </DialogContent>
    </Dialog>
  );
};