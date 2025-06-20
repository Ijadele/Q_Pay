"use client";

import { Button } from "@/components/ui/button";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Download } from "lucide-react";
import { useState } from "react";
import QRCode from "react-qr-code";

//use shadch dialog below
interface QrModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function QrModal({ isOpen, onClose }: QrModalProps) {
  const [qrName, setQrName] = useState("");
  const [step, setStep] = useState(1); // Step to track the QR code generation process

  // const handleGenerateQrCode = () => {};

  // const handleDownloadQrCode = () => {};q

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent>
        {/* <DialogContent className="border-0 bg-transparent p-0 shadow-none"> */}
        {/* <div className="bg-white"> */}
        {step === 1 && (
          <div className="space-y-4 py-10">
            <p>Name</p>
            <Input
              placeholder="Name of QR Code"
              onChange={(e) => setQrName(e.target.value)}
              value={qrName}
            />
            <div className="flex items-center justify-end">
              <Button onClick={() => setStep(2)}>Generate a QR code</Button>
            </div>
          </div>
        )}
        {step === 2 && (
          <div className="flex flex-col items-center space-y-4 py-10">
            <QRCode value={`https://www.example.com/${qrName}`} />
            <div className="flex items-center justify-end space-x-2">
              <Button
                className="flex items-center gap-2"
                onClick={() => setStep(3)}
              >
                Download <Download />
              </Button>
            </div>
          </div>
        )}
        {step === 3 && (
          <div className="flex flex-col items-center space-y-4 py-10">
            <QRCode value={`https://www.example.com/${qrName}`} />
            <p className="text-lg font-semibold">Scan to Pay</p>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}

{
  /* <div className="relative h-8 bg-black/5">
          <div className="absolute top-0 right-0 left-0 h-4 bg-white">
            <svg
              viewBox="0 0 400 16"
              className="h-full w-full"
              preserveAspectRatio="none"
            >
              <path
                d="M0,16 Q10,0 20,16 Q30,0 40,16 Q50,0 60,16 Q70,0 80,16 Q90,0 100,16 Q110,0 120,16 Q130,0 140,16 Q150,0 160,16 Q170,0 180,16 Q190,0 200,16 Q210,0 220,16 Q230,0 240,16 Q250,0 260,16 Q270,0 280,16 Q290,0 300,16 Q310,0 320,16 Q330,0 340,16 Q350,0 360,16 Q370,0 380,16 Q390,0 400,16 L400,16 L0,16 Z"
                fill="#374151"
              />
            </svg>
          </div>
        </div> */
}
{
  /* </div> */
}
