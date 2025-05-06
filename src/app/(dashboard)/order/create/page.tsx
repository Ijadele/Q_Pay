"use client";

import Navbar from "@/components/layout/navbar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import React, { useState } from "react";
import { CreateOrUpdateOrderType } from "@/__types__/order";
import { useCreateOrder, useUpdateOrder } from "@/services/order"; 
import { useGetInventories } from "@/services/products/inventory";

type AddOrderProps = {
    defaultValues?: Partial<CreateOrUpdateOrderType> & { id?: string };
    page: number; // Required for invalidating query
  };
const AddOrder = ({ defaultValues, page}: AddOrderProps ) => {
    const { data: inventories } = useGetInventories();

    const [formData, setFormData] = useState({
        inventory: defaultValues?.orderProducts?.[0]?.product_id || "",
        orderName: inventories?.data.inventory.map((item) => item.product.name) || "",
        table: inventories?.data.inventory.map((item) => item.product.sku)
      });
    

      const createOrderMutation = useCreateOrder(page);
      const updateOrderMutation = useUpdateOrder(page);
    
      const isEditing = Boolean(defaultValues?.id);
      const isSubmitting = createOrderMutation.isPending || updateOrderMutation.isPending;
    

  const handleChange = (name: string, value: string) => {
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const payload: CreateOrUpdateOrderType = {
      business_id: "c0721583-98a4-44c0-bb60-839265882795",
      total_amount: 1000, // replace with actual logic
      status: "pending",
      orderProducts: [
        {
          product_id: formData.inventory,
          quantity: 1,
        },
      ],
    };

    if (isEditing && defaultValues?.id) {
      updateOrderMutation.mutate(
        { id: defaultValues.id, data: payload },
        {
          onSuccess: () => console.log("Updated!"),
          onError: (error) => console.error(error.message),
        }
      );
    } else {
      createOrderMutation.mutate(payload, {
        onSuccess: () => console.log("Created!"),
        onError: (error) => console.error(error.message),
      });
    }
  };


  return (
    <div>
      <Navbar title="Orders" />
      <div className="p-8 pr-12">
        <h2 className="text-xl font-semibold text-gray-800 pb-8">Create New Order</h2>
        <form
          onSubmit={handleSubmit}
          className="bg-white p-8 rounded-lg space-y-6 mx-auto"
        >
          {/* Inventory Select */}
          <div>
            <Label htmlFor="inventory" className="text-sm font-medium text-gray-800">
              Inventory
            </Label>
            <Select onValueChange={(value) => handleChange("inventory", value)}>
              <SelectTrigger className="mt-2 w-full border-gray-400">
                <SelectValue placeholder="Select Items from Inventory" />
              </SelectTrigger>
              <SelectContent>
                {inventories?.data.inventory.map((item) => (
                    <SelectItem key={item.id} value={item.id}>{item.product.category }</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Order Name Input */}
          <div>
            <Label htmlFor="orderName" className="text-sm font-medium text-gray-800">
              Order Name
            </Label>
            <Input
              id="orderName"
              name="orderName"
              className="mt-2 border-gray-400"
              placeholder="Enter Order Name"
              value={formData.orderName}
              onChange={(e) => handleChange("orderName", e.target.value)}
            />
          </div>

          {/* Table Select */}
          <div>
            <Label htmlFor="table" className="text-sm font-medium text-gray-800">
              Table
            </Label>
            <Select onValueChange={(value) => handleChange("table", value)}>
              <SelectTrigger className="mt-2 w-full border-gray-400">
                <SelectValue placeholder="Select Table" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="table1">Table 1</SelectItem>
                <SelectItem value="table2">Table 2</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Submit Button */}
          <div className="flex justify-end pt-4">
            <Button
              type="submit"
              className="bg-orange-500 hover:bg-orange-600 text-white rounded-md"
              disabled={isSubmitting}
            >
              {isSubmitting ? "Submitting...": isEditing ? "Update Order" : "Add New Order"}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddOrder;
