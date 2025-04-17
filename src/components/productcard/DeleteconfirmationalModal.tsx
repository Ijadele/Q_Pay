// components/DeleteConfirmationModal.tsx
"use client";

import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

interface DeleteConfirmationModalProps {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
}

export default function DeleteConfirmationModal({ open, onClose, onConfirm }: DeleteConfirmationModalProps) {
  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="p-0 max-w-sm w-1/4 rounded-xl text-center">
        <div className="border-b">
          <DialogHeader>
            <DialogTitle className="text-lg font-semibold text-center pt-6">Delete Category</DialogTitle>
          </DialogHeader>
        </div>

        <div className="text-sm text-gray-600 pt-2">
          Do you really want to delete this category?
        </div>

        <DialogFooter className="flex sm:justify-center items-center gap-4 p-6">
          <Button
            variant="outline"
            className="border-gray-300 text-gray-800 font-medium"
            onClick={onClose}
          >
            Decline
          </Button>
          <Button
            className="bg-primary hover:bg-orange-600 text-white font-medium"
            onClick={onConfirm}
          >
            Yes, Delete
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
