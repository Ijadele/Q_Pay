"use client";

import Navbar from "@/components/layout/navbar";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Loader2, PlusCircle, Trash2 } from "lucide-react";
import React, { useState } from "react";
import QrModal from "./qr-modal";
import { useGetQrs, useDeleteQr } from "@/services/qr";
import Link from "next/link";
import Image from "next/image";
import { toast } from "sonner";

const QrManagement = () => {
  const [openModal, setOpenModal] = useState(false);
  const [viewQr, setViewQr] = useState<{
    name: string;
    qr_data: string;
  } | null>(null);  
  const { data: qrData, isLoading } = useGetQrs();
  const { mutate: deleteQr, isPending: deleting } = useDeleteQr();

  const handleDeleteClick = (id: string) => {
    deleteQr(id, {
      onSuccess: () => toast.success("QR Code deleted"),
      onError: () => toast.error("Failed to delete QR Code"),
    });
  };

  return (
    <main>
      <Navbar title="QR Management" />
      <QrModal isOpen={openModal} onClose={() => {setOpenModal(false); setViewQr(null);}} viewQr={viewQr} />

      <section className="space-y-4 p-4 py-6 md:px-8 md:pr-12">
        <div className="mb-5 flex items-center justify-between">
          <h2 className="text-xl font-medium">QR Code Generator</h2>

          <Button className="rounded-xl" onClick={() => setOpenModal(true)}>
            + Generate a QR Code
          </Button>
        </div>

        <div>
          <Table className="rounded-lg bg-white">
            <TableHeader>
              <TableRow className="text-gray-600 *:p-4 *:text-center">
                <TableHead>{""}</TableHead>
                <TableHead>QR Code Name</TableHead>
                <TableHead>Date Created</TableHead>
                <TableHead>URL Link</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {isLoading ? (
                <TableRow>
                  <TableCell colSpan={5}>
                    <div className="flex items-center justify-center py-4">
                      <Loader2 className="animate-spin" />
                    </div>
                  </TableCell>
                </TableRow>
              ) : qrData?.data.length ? (
                qrData.data.map((qr) => (
                  <TableRow key={qr.id} className="border-b *:px-4 *:py-2 *:text-center">
                    <TableCell>
                      <Image
                        src={qr.qr_data}
                        alt={qr.name}
                        width={60}
                        height={60}
                        className="mx-auto rounded"
                      />
                    </TableCell>
                    <TableCell className="font-medium">{qr.name}</TableCell>
                    <TableCell>
                      {new Date(qr.createdAt).toLocaleDateString("en-GB", {
                        year: "numeric",
                        month: "short",
                        day: "numeric",
                      })}
                    </TableCell>
                    <TableCell>
                      <Link
                        href="#"
                        onClick={(e) => {
                          e.preventDefault();
                          setViewQr({ name: qr.name, qr_data: qr.qr_data });
                          setOpenModal(true);
                        }}
                        className="text-primary underline"
                      >
                        View
                      </Link>
                    </TableCell>
                    <TableCell>
                      <Button
                        variant="destructive"
                        size="icon"
                        className="rounded-none bg-transparent text-red-500 hover:bg-gray-100"
                        onClick={() => handleDeleteClick(qr.id)}
                        disabled={deleting}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={5} className="text-center py-6">
                    No QR codes found.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>

        {/* Show this only if there's no QR data */}
        {!isLoading && qrData?.data.length === 0 && (
          <div className="flex w-full items-center justify-between py-12">
            <button
              className="mx-auto flex cursor-pointer items-center justify-center gap-2 font-medium"
              onClick={() => setOpenModal(true)}
            >
              <PlusCircle /> Generate a QR Code
            </button>
          </div>
        )}
      </section>
    </main>
  );
};

export default QrManagement;
