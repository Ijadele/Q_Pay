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
  const { data: orderData, isLoading: orderLoading } = useGetOrderById(
    orderId || "",
  );

  const [formData, setFormData] = useState({
    inventory: [""],
    customerName: "",
    table: "",
  });

  useEffect(() => {
    if (isEdit && orderData) {
      setFormData({
        customerName: orderData.order_name || "",
        table: orderData.order_number || "",
        inventory: orderData.orderProducts?.map((op) => op.product_id) || [""],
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

  const handleInventoryChange = (index: number, value: string) => {
    const updated = [...formData.inventory];
    updated[index] = value;
    setFormData({ ...formData, inventory: updated });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const selectedInventories = formData.inventory.map((productId) => {
      const found = inventories?.data.inventory.find(
        (inv) => inv.product.id === productId,
      );
      return {
        product_id: productId,
        quantity:
          orderData?.orderProducts?.find((op) => op.product_id === productId)
            ?.quantity || 1,
        price: found?.product.price || 0,
      };
    });

    const totalAmount = selectedInventories.reduce(
      (acc, item) => acc + item.quantity * item.price,
      0,
    );

    const payload: CreateOrUpdateOrderType = {
      business_id: orderData?.business_id || "",
      total_amount: totalAmount,
      status: orderData?.status || "pending",
      products: selectedInventories.map(({ product_id, quantity }) => ({
        product_id,
        quantity,
      })),
      order_number: formData.table,
      order_name: formData.customerName,
    };

    if (isEdit && orderId) {
      updateOrderMutation.mutate(
        { id: orderId, data: payload },
        {
          onSuccess: () => router.push("/order"),
          onError: (error) => console.error(error.message),
        },
      );
    } else {
      createOrderMutation.mutate(payload, {
        onSuccess: () => {
          router.push("/order");
          console.log("Order created successfully! Navigating to /order...");
        },
        onError: (error) => console.error(error.message),
      });
    }
  };

  if (isEdit && orderLoading) return <p className="p-8">Loading order...</p>;

  return (
    <div>
      <Navbar title="Orders" />
      <div className="p-8 pr-12">
        <h1 className="pb-8 text-xl font-semibold text-gray-800">
          {isEdit ? "Edit Order" : "Create New Order"}
        </h1>

        <form
          onSubmit={handleSubmit}
          className="mx-auto space-y-6 rounded-lg bg-white p-8"
        >
          {/* Inventory Select */}
          <div className="space-y-4">
            <Label className="text-sm font-medium text-gray-800">
              Inventory
            </Label>
            {formData.inventory.map((productId, index) => (
              <Select
                key={index}
                onValueChange={(value) => handleInventoryChange(index, value)}
                value={productId}
              >
                <SelectTrigger className="mt-2 w-full border-gray-400">
                  <SelectValue placeholder="Select item from inventories" />
                </SelectTrigger>
                <SelectContent>
                  {inventories?.data.inventory.map((item) => (
                    <SelectItem key={item.id} value={item.product.id}>
                      {item.product.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            ))}
          </div>

          {/* Customer Name */}
          <div>
            <Label className="text-sm font-medium text-gray-800">
              Customer Name
            </Label>
            <Input
              placeholder="Enter Order Name"
              className="mt-2 border-gray-400"
              value={formData.customerName}
              onChange={(e) => handleChange("customerName", e.target.value)}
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
              className="rounded-md bg-orange-500 text-white hover:bg-orange-600"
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
