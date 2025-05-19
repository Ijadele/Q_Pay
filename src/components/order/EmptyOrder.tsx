import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import Image from "next/image";
import { ReactNode } from "react";

type EmptyOrderStateProps = {
  title?: string;
  description?: string;
  buttonText?: string;
  onNewOrderClick?: () => void;
  icon?: ReactNode;
  buttonElement?: ReactNode;
};

export default function EmptyOrderState({
  title,
  description,
  buttonText, 
  onNewOrderClick,
  icon,
  buttonElement,
}: EmptyOrderStateProps) {
  return (
    <div className="w-full h-full bg-white flex flex-col items-center justify-center text-center py-20">
      <div className="w-24 h-24 rounded-full bg-[#F6F6F9] flex items-center justify-center mb-6">
        {icon ? (
          icon
        ) : (
          <Image
            src="/empty-bag.svg" // Put your icon here or update the src path
            alt="Empty icon"
            width={40}
            height={40}
          />
        )}
      </div>
      <h2 className="text-lg font-semibold text-gray-900 mb-1">{title}</h2>
      <p className="text-gray-500 text-sm max-w-sm mb-4">{description}</p>
      {/* Prefer buttonElement if provided, else fallback to default button */}
      {buttonElement ? (
        buttonElement
      ) : (
        <Button
          onClick={onNewOrderClick}
          className="bg-primary rounded-xl hover:bg-orange-600 text-white"
        >
          <Plus className="w-4 h-4 mr-2" />
          {buttonText}
        </Button>
      )}
    </div>
  );
}
