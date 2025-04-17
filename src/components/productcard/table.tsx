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
import { Trash2, FileText, SquarePen, Pencil } from "lucide-react";
import { Input } from "../ui/input";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../ui/dialog";
import React, { useRef, useState } from "react";
import {
  Select,
  SelectContent,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import { SelectItem } from "@radix-ui/react-select";

type Product = {
  id: number;
  image: string;
  name: string;
  category: string;
  price: string;
  quantity: number;
};

const products: Product[] = [
  {
    id: 1,
    image: "/images/maggi.png",
    name: "Maggi Food Seasoning",
    category: "Food Product",
    price: "₦690.00",
    quantity: 63,
  },
  {
    id: 2,
    image: "/images/maggi.png",
    name: "Maggi Food Seasoning",
    category: "Food Product",
    price: "₦690.00",
    quantity: 63,
  },
  {
    id: 3,
    image: "/images/maggi.png",
    name: "Maggi Food Seasoning",
    category: "Food Product",
    price: "₦690.00",
    quantity: 63,
  },
  {
    id: 4,
    image: "/images/maggi.png",
    name: "Maggi Food Seasoning",
    category: "Food Product",
    price: "₦690.00",
    quantity: 63,
  },
  {
    id: 5,
    image: "/images/maggi.png",
    name: "Maggi Food Seasoning",
    category: "Food Product",
    price: "₦690.00",
    quantity: 63,
  },
];

export default function ProductTable() {
  const [open, setOpen] = useState(false);
  return (
    <div className="p-6">
      <div className="rounded-lg border">
        <Table>
          <TableHeader>
            <TableRow className="bg-white">
              <TableHead className="text-gray-600">Image</TableHead>
              <TableHead className="text-gray-600">Product Name</TableHead>
              <TableHead className="text-gray-600">Category</TableHead>
              <TableHead className="text-gray-600">Price</TableHead>
              <TableHead className="text-gray-600">Quantity</TableHead>
              <TableHead className="text-gray-600">Overview</TableHead>
              <TableHead className="text-gray-600">Action</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {products.map((product) => (
              <TableRow key={product.id} className="border-b">
                <TableCell>
                  <img
                    src={product.image}
                    alt={product.name}
                    className="h-12 w-12 object-cover"
                  />
                </TableCell>
                <TableCell>{product.name}</TableCell>
                <TableCell>{product.category}</TableCell>
                <TableCell>{product.price}</TableCell>
                <TableCell>{product.quantity}</TableCell>
                <TableCell>
                  <FileText className="cursor-pointer text-gray-500" />
                </TableCell>
                <TableCell className="flex space-x-2">
                  <Button variant="outline" size="icon">
                    <Pencil className="h-4 w-4" />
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
      {/* Add an Item Button - Opens Modal */}
      <div className="mt-4 flex justify-center">
        {/* Add an Item Button - Opens Modal */}
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button
              variant="ghost"
              className="text-md flex cursor-pointer items-center text-black"
            >
              <SquarePen className="size-[30px]" />
              <span className="text-md">Add an Item</span>
            </Button>
          </DialogTrigger>

          {/* Modal Content */}
          <DialogContent className="w-full max-w-2xl">
            <DialogHeader>
              <DialogTitle className="text-md text-center font-semibold text-gray-600">
                New Product
              </DialogTitle>
            </DialogHeader>

            {/* Scrollable Form */}
            <div className="max-h-[70vh] overflow-y-auto px-2">
              <form className="space-y-4">
                {/* Image Upload */}
                <div className="flex items-center justify-center">
                  <div className="flex h-20 w-20 items-center justify-center rounded-md border-2 border-dashed">
                    {/* Placeholder for Image Upload */}
                  </div>
                  <p className="px-3 text-sm text-gray-400">
                    Drag image here <br />
                    <span className="px-2"> or </span> <br />{" "}
                    <span className="text-primary cursor-pointer">
                      Browse image
                    </span>
                  </p>
                </div>

                {/* Form Fields */}
                <div className="flex items-center gap-4">
                  <label className="w-32 font-medium text-gray-600">
                    Product Name:
                  </label>
                  <Input className="flex-1" placeholder="Enter product name" />
                </div>

                <div className="flex items-center gap-4">
                  <label className="w-32 font-medium text-gray-600">
                    Category:
                  </label>
                  <Select>
                    <SelectTrigger className="border-input focus:ring-primary placeholder:text-muted-foreground h-10 flex-1 rounded-md border bg-transparent px-3 text-sm transition-colors focus:ring-1 focus:outline-none">
                      <SelectValue placeholder="Enter product category" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="label1">Label 1</SelectItem>
                      <SelectItem value="label2">Label 2</SelectItem>
                      <SelectItem value="label3">Label 3</SelectItem>
                      <SelectItem value="label4">Label 4</SelectItem>
                      <SelectItem value="label5">Label 5</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="flex items-center gap-4">
                  <label className="w-32 font-medium text-gray-600">
                    Description:
                  </label>
                  <textarea
                    className="h-10 flex-1 resize-none rounded-md border px-3 py-2 text-sm outline-none"
                    placeholder="Enter product description"
                  />
                </div>

                <div className="flex items-center gap-4">
                  <label className="w-32 font-medium text-gray-600">
                    Currency:
                  </label>
                  <Input className="flex-1" placeholder="Enter currency" />
                </div>

                <div className="flex items-center gap-4">
                  <label className="w-32 font-medium text-gray-600">
                    Buying Price:
                  </label>
                  <Input className="flex-1" placeholder="Enter buying price" />
                </div>

                <div className="flex items-center gap-4">
                  <label className="w-32 font-medium text-gray-600">
                    Quantity:
                  </label>
                  <Input
                    className="flex-1"
                    placeholder="Enter product quantity"
                  />
                </div>

                <div className="flex items-center gap-4">
                  <label className="w-32 font-medium text-gray-600">
                    Unit:
                  </label>
                  <Input className="flex-1" placeholder="Enter product unit" />
                </div>

                <div className="flex items-center gap-4">
                  <label className="w-32 font-medium text-gray-600">
                    Expiry Date:
                  </label>
                  <Input className="flex-1" placeholder="Enter expiry date" />
                </div>
              </form>
            </div>

            {/* Footer Buttons */}
            <DialogFooter className="mt-2">
              <Button
                className="border-gray-400"
                variant="outline"
                onClick={() => setOpen(false)}
              >
                Discard
              </Button>
              <Button className="bg-primary text-white">Add Product</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}
