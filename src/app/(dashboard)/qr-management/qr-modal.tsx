"use client";

import { Button } from "@/components/ui/button";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { useCreateQr } from "@/services/qr";
import { Download } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";
import { toast } from "sonner";

//use shadch dialog below
interface QrModalProps {
  isOpen: boolean;
  onClose: () => void;
  viewQr?: {
    name: string;
    qr_data: string;
  } | null;
}

export default function QrModal({ isOpen, onClose, viewQr }: QrModalProps) {
  const [qrName, setQrName] = useState("");
  const [step, setStep] = useState(1); // Step to track the QR code generation process
  const [qrImageUrl, setQrImageUrl] = useState("");

  const { mutateAsync: createQr } = useCreateQr();

  useEffect(() => {
    if (viewQr) {
      setQrName(viewQr.name);
      setQrImageUrl(viewQr.qr_data);
      setStep(2);
    }
  }, [viewQr]);

  const handleGenerateQrCode = async () => {
    if (!qrName.trim()) {
      toast.error("QR name is required");
      return;
    }

    try {
      const data = await createQr({ name: qrName });
      setQrImageUrl(data.qr_data); // image URL from backend
      setStep(2);
    } catch (err) {
      toast.error((err as Error).message || "Failed to generate QR code");
    }
  };

 const handleDownload = () => {
    const link = document.createElement("a");
    link.href = qrImageUrl;
    link.download = `${qrName}.png`;
    link.click();
  };

  const reset = () => {
    setQrName("");
    setQrImageUrl("");
    setStep(1);
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={reset}>
      <DialogContent>
        {step === 1 && (
          <div className="space-y-4 py-10">
            <p>Name</p>
            <Input
              placeholder="Name of QR Code"
              onChange={(e) => setQrName(e.target.value)}
              value={qrName}
            />
            <div className="flex items-center justify-end">
              <Button onClick={handleGenerateQrCode}>Generate a QR code</Button>
            </div>
          </div>
        )}
        {step === 2 && (
          <div className="flex flex-col items-center space-y-2 py-10">
            <p className="text-2xl font-bold text-gray-900">Scan to Pay</p>
            <Image
              src={qrImageUrl}
              alt="Generated QR Code"
              width={300}
              height={200}
              className="rounded"
            />
            {/* ✅ QR Name displayed here */}
            <p className="text-lg font-bold text-gray-900">{qrName}</p>
            <div className="flex items-center justify-end space-x-2">
              <Button
                className="flex items-center gap-2"
                onClick={handleDownload}
              >
                Download <Download />
              </Button>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}