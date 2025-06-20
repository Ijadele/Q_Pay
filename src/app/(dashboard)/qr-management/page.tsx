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
import { PlusCircle } from "lucide-react";
import React, { useState } from "react";
import QrModal from "./qr-modal";

const QrManagement = () => {
  const [openModal, setOpenModal] = useState(false);

  return (
    <main>
      <Navbar title="QR Management" />
      <QrModal isOpen={openModal} onClose={() => setOpenModal(false)} />

      <section className="space-y-4 p-4 py-6 md:px-8 md:pr-12">
        <div className="mb-5 flex items-center justify-between">
          <h2 className="text-xl font-medium">Qr Code Generator </h2>

          <Button className="rounded-xl" onClick={() => setOpenModal(true)}>
            + Generate a Qr Code
          </Button>
        </div>

        <div>
          <Table className="rounded-lg bg-white">
            <TableHeader className="">
              <TableRow className="text-gray-600 *:p-4 *:text-center">
                <TableHead>Qr Code Name</TableHead>
                <TableHead>Date Created</TableHead>
                <TableHead>Url Link</TableHead>
                <TableHead>Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              <TableRow className="border-b *:px-4 *:py-2 *:text-center">
                <TableCell>1</TableCell>
                <TableCell>2</TableCell>
                <TableCell>3</TableCell>
                <TableCell>4</TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </div>

        <div className="flex w-full items-center justify-between py-12">
          <button
            className="mx-auto flex cursor-pointer items-center justify-center gap-2 font-medium"
            onClick={() => setOpenModal(true)}
          >
            <PlusCircle /> Generate a Qr Code
          </button>
        </div>
      </section>
    </main>
  );
};

export default QrManagement;
