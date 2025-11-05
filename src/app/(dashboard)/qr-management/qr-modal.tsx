"use client";

import { Button } from "@/components/ui/button";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { useCreateQr, useUpdateQr } from "@/services/qr";
import { Download } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";
import { toast } from "sonner";

//use shadch dialog below
interface QrModalProps {
  isOpen: boolean;
  onClose: () => void;
  viewQr?: {
    id: string;
    name: string;
    qr_data: string;
  } | null;
  editmode?: boolean;
}

export default function QrModal({
  isOpen,
  onClose,
  viewQr,
  editmode,
}: QrModalProps) {
  const [qrName, setQrName] = useState("");
  const [step, setStep] = useState(1); // Step to track the QR code generation process
  const [qrImageUrl, setQrImageUrl] = useState("");
  const [isEditing, setIsEditing] = useState(false);

  const { mutateAsync: createQr } = useCreateQr();
  const { mutateAsync: updateQr } = useUpdateQr();

  useEffect(() => {
    if (viewQr) {
      setQrName(viewQr.name);
      setQrImageUrl(viewQr.qr_data);
      setStep(2);
      setIsEditing(editmode ?? false);
    }
  }, [viewQr, editmode]);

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

  const handleUpdateQrCode = async () => {
    if (!qrName.trim() || !viewQr?.id) return;

    try {
      await updateQr({
        id: viewQr.id,
        name: qrName,
      });
      toast.success("QR Code updated successfully");
      setIsEditing(false);
    } catch (err) {
      toast.error((err as Error).message || "Failed to update QR code");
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
    setIsEditing(false);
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
        {step === 2 && !isEditing && (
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

        {step === 2 && isEditing && (
          <div className="flex flex-col items-center text-center">
            <p className="mb-6 text-2xl font-bold text-gray-900">Scan to Pay</p>
            <Image
              src={qrImageUrl}
              alt="Generated QR Code"
              width={240}
              height={240}
              className="mb-6 rounded-lg"
            />
            <div className="mb-2 w-full text-left">
              <label className="text-sm font-medium text-gray-800">
                Edit Name
              </label>
            </div>
            <Input
              className="mb-6 w-full rounded-lg border border-gray-300 px-4 py-2 text-sm"
              value={qrName}
              onChange={(e) => setQrName(e.target.value)}
              placeholder="Enter name"
            />
            <div className="flex justify-start gap-2">
              <Button
                onClick={handleUpdateQrCode}
                className="w-full rounded bg-orange-500 py-2 text-white hover:bg-orange-600"
              >
                Save
              </Button>
              <Button
                variant="outline"
                onClick={() => setIsEditing(false)}
                className="w-full rounded border-gray-300 py-2 text-gray-800"
              >
                Cancel
              </Button>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
