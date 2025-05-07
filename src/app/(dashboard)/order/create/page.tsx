"use client";

import { useSearchParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import {
  useCreateOrder,
  useUpdateOrder,
  useGetOrderById,
} from "@/services/order";
import { useGetInventories } from "@/services/products/inventory";
import Navbar from "@/components/layout/navbar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { CreateOrUpdateOrderType } from "@/__types__/order";

const AddOrderPage = () => {
  const searchParams = useSearchParams();
  const router = useRouter();

  const isEdit = searchParams.get("edit") === "true";
  const orderId = searchParams.get("id");

  const { data: inventories } = useGetInventories({});
  const { data: orderData, isLoading: orderLoading } = useGetOrderById(orderId || "");

  const [formData, setFormData] = useState({
    inventory: "",
    orderName: "",
    table: "",
  });

  useEffect(() => {
    if (isEdit && orderData) {
        setFormData({
            inventory: orderData.orderProducts?.[0]?.product_id || "",
            orderName: orderData.orderProducts
              .map((item) => item.product.name)
              .join(", ") || "",
            table: orderData.order_number || "",
          });
    }
  }, [orderData, isEdit]);

  const createOrderMutation = useCreateOrder(1);
  const updateOrderMutation = useUpdateOrder(1);

  const isSubmitting =
    createOrderMutation.isPending || updateOrderMutation.isPending;

  const handleChange = (name: string, value: string) => {
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const payload: CreateOrUpdateOrderType = {
      business_id: "c0721583-98a4-44c0-bb60-839265882795",
      total_amount: 1000,
      status: "pending",
      orderProducts: [
        {
          product_id: formData.inventory,
          quantity: 1,
        },
      ],
      order_number: formData.table,
    };

    if (isEdit && orderId) {
      updateOrderMutation.mutate(
        { id: orderId, data: payload },
        {
          onSuccess: () => router.push("/order"),
          onError: (error) => console.error(error.message),
        }
      );
    } else {
      createOrderMutation.mutate(payload, {
        onSuccess: () => router.push("/order"),
        onError: (error) => console.error(error.message),
      });
    }
  };

  if (isEdit && orderLoading) return <p className="p-8">Loading order...</p>;

  return (
    <div>
      <Navbar title="Orders" />
      <div className="p-8 pr-12">
        <h1 className="text-xl font-semibold text-gray-800 pb-8">
          {isEdit ? "Edit Order" : "Create New Order"}
        </h1>

        <form
          onSubmit={handleSubmit}
          className="bg-white p-8 rounded-lg space-y-6 mx-auto"
        >
          {/* Inventory Select */}
          <div>
            <Label className="text-sm font-medium text-gray-800">
              Inventory
            </Label>
            <Select
              onValueChange={(value) => handleChange("inventory", value)}
              value={formData.inventory}
            >
              <SelectTrigger className="mt-2 w-full border-gray-400">
                <SelectValue placeholder="Select Items from Inventory" />
              </SelectTrigger>
              <SelectContent>
                {inventories?.data.inventory.map((item) => (
                  <SelectItem key={item.id} value={item.id}>
                    {item.product.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Order Name */}
          <div>
            <Label className="text-sm font-medium text-gray-800">
              Order Name
            </Label>
            <Input
              placeholder="Enter Order Name"
              className="mt-2 border-gray-400"
              value={formData.orderName}
              onChange={(e) => handleChange("orderName", e.target.value)}
            />
          </div>

          {/* Table */}
          <div>
            <Label className="text-sm font-medium text-gray-800">Table</Label>
            <Select
              onValueChange={(value) => handleChange("table", value)}
              value={formData.table}
            >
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
              {isSubmitting
                ? "Submitting..."
                : isEdit
                ? "Update Order"
                : "Add New Order"}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddOrderPage;