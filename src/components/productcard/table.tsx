/* eslint-disable jsx-a11y/alt-text */
/* eslint-disable @next/next/no-img-element */
"use client";

import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Trash2, FileText, Pencil } from "lucide-react";

import React, { useRef, useState } from "react";
import {
  useCreateProduct,
  useDeleteProduct,
  useGetProducts,
  useUpdateProduct,
} from "@/services/products/products";
import { useGetCategories } from "@/services/products/category";
import { useGetInventories } from "@/services/products/inventory";
import AddInventory from "./add-inventory";

export default function ProductTable() {
  const [open, setOpen] = useState(false);
  const [preview, setPreview] = useState<string | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const { data: inventories } = useGetInventories();

  const { mutate: deleteProduct } = useDeleteProduct();
  const { mutate: updateProduct } = useUpdateProduct();
  const { data: categoryData } = useGetCategories();

  return (
    <div>
      {inventories && (
        <div className="flex justify-end py-2">
          <AddInventory />
        </div>
      )}
      <div className="rounded-lg border">
        <Table className="rounded-lg bg-white">
          <TableHeader className="">
            <TableRow className="text-gray-600 *:p-4 *:text-center">
              <TableHead>Image</TableHead>
              <TableHead>Product Name</TableHead>
              <TableHead>Category</TableHead>
              <TableHead>Price</TableHead>
              <TableHead>Quantity</TableHead>
              <TableHead>Overview</TableHead>
              <TableHead>Action</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {inventories?.data?.inventory.map((inventory) => (
              <TableRow
                key={inventory.id}
                className="border-b *:px-4 *:py-2 *:text-center"
              >
                <TableCell>
                  <img
                    src={
                      inventory.product.image
                        ? inventory.product.image
                        : "/images/placeholder.png"
                    }
                    className="mx-auto size-12 object-cover"
                  />
                </TableCell>
                <TableCell>{inventory.product.name}</TableCell>
                <TableCell>{inventory.product.category}</TableCell>
                <TableCell>{inventory.product.price}</TableCell>
                <TableCell>{inventory.quantity}</TableCell>
                <TableCell>
                  <FileText className="cursor-pointer text-gray-500" />
                </TableCell>
                <TableCell className="flex space-x-2">
                  <Button variant="outline" size="icon">
                    <Pencil className="size-4" />
                  </Button>
                  <Button variant="destructive" size="icon">
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
      {!inventories && (
        <div className="flex items-center justify-center py-12">
          <AddInventory />
        </div>
      )}
    </div>
  );
}
