// components/CannotDeleteModal.tsx
"use client";

import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { Children } from "react";

interface ReusableModalProps {
  open: boolean;
  onClose: () => void;
  title: string;
  description: string;
  imageSrc?: string;
  buttonText: string;
  onButtonClick?: () => void;
  children?: React.ReactNode;
}

export default function ReusableModal({ open, onClose, title, imageSrc, buttonText, description, children, onButtonClick }: ReusableModalProps) {
  const handleClick = () => {
    onButtonClick ? onButtonClick() : onClose();
  };
  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-sm p-0 w-1/4 rounded-xl text-center">
        <div className="border-b">
          <DialogHeader>
            <DialogTitle className="text-lg font-semibold text-center w-full pt-6">{title}</DialogTitle>
          </DialogHeader>
        </div>
        <div className="flex flex-col items-center px-6">
          {imageSrc && (
        <Image
        src={imageSrc}
        alt="Lock bin category"
        width={100}
        height={100}
        quality={100}
        />
       )}

        <div className="text-sm text-gray-600 py-2">
          {description}
        </div>
        {children}
    </div>
        <DialogFooter className="flex pb-4 sm:justify-center">
          <Button onClick={handleClick} className="bg-primary hover:bg-orange-600 text-white font-medium px-12">
            {buttonText}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
