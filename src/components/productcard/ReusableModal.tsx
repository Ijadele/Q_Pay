// components/CannotDeleteModal.tsx
"use client";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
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

<<<<<<< HEAD
export default function ReusableModal({ open, onClose, title, imageSrc, buttonText, description, children, onButtonClick }: ReusableModalProps) {
=======
export default function ReusableModal({
  open,
  onClose,
  title,
  imageSrc,
  buttonText,
  description,
  onButtonClick,
}: ReusableModalProps) {
>>>>>>> 0847a802fdc48c86d9e0d73f64521e74980657b0
  const handleClick = () => {
    if (onButtonClick) {
      onButtonClick();
      onClose();
    } else {
      onClose();
    }
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="w-1/4 max-w-sm rounded-xl p-0 text-center">
        <div className="border-b">
          <DialogHeader>
            <DialogTitle className="w-full pt-6 text-center text-lg font-semibold">
              {title}
            </DialogTitle>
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

          <div className="py-2 text-sm text-gray-600">{description}</div>
        </div>
<<<<<<< HEAD
        {children}
    </div>
=======
>>>>>>> 0847a802fdc48c86d9e0d73f64521e74980657b0
        <DialogFooter className="flex pb-4 sm:justify-center">
          <Button
            onClick={handleClick}
            className="bg-primary px-12 font-medium text-white hover:bg-orange-600"
          >
            {buttonText}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
