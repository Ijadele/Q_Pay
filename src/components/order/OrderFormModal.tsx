"use client";

import { useState } from "react";
import { CreateOrUpdateOrderType } from "@/__types__/order";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import { Input } from "../ui/input";
import { Calendar } from "../ui/calendar";
import { Button } from "../ui/button";
import { useGetInventories } from "@/services/products/inventory";

type OrderFormModalProps = {
  trigger: React.ReactElement;
  onSubmit: (data: CreateOrUpdateOrderType) => void;
  defaultValues?: Partial<CreateOrUpdateOrderType> & { id?: string };
};

type FormState = {
  inventory: string;
  orderName: string;
  productName: string;
  orderDate: Date;
  qr: string;
  totalAmount: string;
  status: CreateOrUpdateOrderType["status"];
};

export function OrderFormModal({
  trigger,
  onSubmit,
  defaultValues,
}: OrderFormModalProps) {
  const { data: inventories, isLoading: loadingInventory } = useGetInventories();

  const [formData, setFormData] = useState<FormState>({
    inventory: "",
    orderName: "",
    productName: "",
    orderDate: new Date(),
    qr: "",
    totalAmount: "",
    status: "pending",
    ...defaultValues,
  });

  const handleChange = (key: keyof FormState, value: any) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
  };

  const handleSubmit = () => {
    const payload: CreateOrUpdateOrderType = {
      business_id: "c0721583-98a4-44c0-bb60-839265882795", // Replace with dynamic business ID if available
      total_amount: Number(formData.totalAmount),
      status: formData.status,
      orderProducts: [
        {
          product_id: formData.inventory,
          quantity: 1, // Optional: make dynamic later
        },
      ],
    };

    onSubmit(payload);
  };

  return (
    <Dialog>
      <DialogTrigger asChild>{trigger}</DialogTrigger>
      <DialogContent className="max-w-3xl">
        <DialogHeader>
          <DialogTitle>
            {defaultValues?.id ? "Edit Order" : "Create New Order"}
          </DialogTitle>
        </DialogHeader>

        <div className="grid grid-cols-1 gap-4 py-4">
          {/* Inventory Dropdown */}
          <Select
            onValueChange={(val) => handleChange("inventory", val)}
            defaultValue={formData.inventory}
          >
            <SelectTrigger>
              <SelectValue
                placeholder={
                  loadingInventory ? "Loading inventory..." : "Select Items from Inventory"
                }
              />
            </SelectTrigger>
            <SelectContent>
              {inventories?.data.inventory.map((inv) => (
                <SelectItem key={inv.id} value={inv.id}>
                  {inv.product.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          {/* Order Name */}
          <Input
            placeholder="Enter Order Name"
            value={formData.orderName}
            onChange={(e) => handleChange("orderName", e.target.value)}
          />

          {/* Product Name */}
          <Input
            placeholder="Enter Product Name"
            value={formData.productName}
            onChange={(e) => handleChange("productName", e.target.value)}
          />

          {/* QR Number */}
          <Input
            placeholder="Enter QR Number"
            value={formData.qr}
            onChange={(e) => handleChange("qr", e.target.value)}
          />

          {/* Total Amount */}
          <Input
            type="number"
            placeholder="Enter Total Amount"
            value={formData.totalAmount}
            onChange={(e) => handleChange("totalAmount", e.target.value)}
          />

          {/* Status */}
          <Select
            onValueChange={(val) => handleChange("status", val as FormState["status"])}
            defaultValue={formData.status}
          >
            <SelectTrigger>
              <SelectValue placeholder="Enter Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="pending">Pending</SelectItem>
              <SelectItem value="completed">Completed</SelectItem>
              <SelectItem value="cancelled">Cancelled</SelectItem>
              <SelectItem value="returned">Returned</SelectItem>
              <SelectItem value="damaged">Damaged</SelectItem>
            </SelectContent>
          </Select>

          {/* Order Date */}
          <Calendar
            mode="single"
            selected={formData.orderDate}
            onSelect={(val) => handleChange("orderDate", val ?? new Date())}
          />
        </div>

        <DialogFooter>
          <Button onClick={handleSubmit} className="bg-orange-500 text-white">
            {defaultValues?.id ? "Update Order" : "Add New Order"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}