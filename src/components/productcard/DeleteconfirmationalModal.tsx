// components/DeleteConfirmationModal.tsx
"use client";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Loader2 } from "lucide-react";

interface DeleteConfirmationModalProps {
  title: string;
  text: string;
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
  loading?: boolean;
}

export default function DeleteConfirmationModal({
  title,
  text,
  open,
  onClose,
  onConfirm,
  loading = false,
}: DeleteConfirmationModalProps) {
  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="w-1/4 max-w-sm rounded-xl p-0 text-center">
        <div className="border-b">
          <DialogHeader>
            <DialogTitle className="pt-6 text-center text-lg font-semibold">
              {title}
            </DialogTitle>
          </DialogHeader>
        </div>

        <div className="pt-2 text-sm text-gray-600">{text}</div>

        <DialogFooter className="flex items-center gap-4 p-6 sm:justify-center">
          <Button
            variant="outline"
            className="border-gray-300 font-medium text-gray-800"
            onClick={onClose}
          >
            Decline
          </Button>
          <Button
            className="bg-primary min-w-12 font-medium text-white hover:bg-orange-600"
            onClick={onConfirm}
          >
            {loading ? <Loader2 className="animate-spin" /> : "Yes, Delete"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
