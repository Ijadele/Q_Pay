"use client";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

interface Props {
  modalState: boolean;
  title: string;
  description: string;
}

export function SuccessModal({ modalState, title, description }: Props) {
  const [open, setOpen] = useState(modalState);

  useEffect(() => setOpen(modalState), [modalState]);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="bg-white">
        <section className="flex items-center justify-center">
          <div className="max-w-sm text-center">
            <div>
              {/* Success Icon */}
              <Image
                src="/image/IconContainer.svg"
                alt="Success Icon"
                width={120}
                height={120}
                quality={100}
                className="mx-auto"
              />

              {/* Success Message */}
              <h1 className="mt-4 text-xl font-medium text-[#000501]">
                {title}
              </h1>

              {/* Subtext */}
              <p className="mt-2 text-sm text-[#1B1F26] opacity-72">
                {description}
              </p>
            </div>

            <Link href="/">
              <Button className="my-4" size="sm">
                Login
              </Button>
            </Link>
          </div>
        </section>
      </DialogContent>
    </Dialog>
  );
}
