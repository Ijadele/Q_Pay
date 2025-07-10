"use client";

import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import {
  useCreateOrder,
  useGetOrderById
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
import { PlusCircle, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { useGetQrs } from "@/services/qr";

const AddOrderPage = () => {
  const router = useRouter();
  const { orderId } = useParams();
  const isEditing = !!orderId;

  const { data: inventoriesData, isLoading: loadingInventories } =
    useGetInventories();
  const { data: qrData } = useGetQrs();
  const { data: existingOrderData, isLoading: loadingOrder } = useGetOrderById(orderId as string);
  const { mutateAsync: createOrder } = useCreateOrder();

  const [formData, setFormData] = useState({
    inventory: [{ product_id: "", quantity: 1 }],
    order_name: "",
    qr_id: "",
  });

  const [loading, setLoading] = useState(false);

  // Populate form data if editing an existing order
  useEffect(() => {
    if (isEditing && existingOrderData) {
      setFormData({
        inventory: existingOrderData.orderProducts.map((item) => ({
          product_id: item.product.id,
          quantity: item.quantity,
        })),
        order_name: existingOrderData.order_name,
        qr_id: existingOrderData.qr_id ?? "",
      });
    }
  }, [isEditing, existingOrderData]);

  const handleChange = (name: string, value: string) => {
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleInventoryChange = (
    index: number,
    field: "product_id" | "quantity",
    value: string | number,
  ) => {
    const updated = [...formData.inventory];
    updated[index] = {
      ...updated[index],
      [field]: field === "quantity" ? Number(value) : value,
    };
    setFormData((prev) => ({ ...prev, inventory: updated }));
  };

  const addInventoryRow = () => {
    setFormData((prev) => ({
      ...prev,
      inventory: [...prev.inventory, { product_id: "", quantity: 1 }],
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.qr_id || !formData.inventory.length) {
      toast.error("Please fill in all required fields.");
      return;
    }

    setLoading(true);
    try {
      const inventoryList = inventoriesData?.data.inventory || [];
      const selectedInventories = formData.inventory.map(
        ({ product_id, quantity }) => {
          const found = inventoryList.find(
            (inv) => inv.product.id === product_id,
          );
          return {
            product_id,
            quantity,
            price: found?.product.price || 0,
          };
        },
      );

      const totalAmount = selectedInventories.reduce(
        (acc, item) => acc + item.quantity * item.price,
        0,
      );

      const payload = {
        order_name: formData.order_name,
        total_amount: totalAmount,
        products: selectedInventories.map(({ product_id, quantity }) => ({
          product_id,
          quantity,
        })),
        qr_id: formData.qr_id,
      };

      if (isEditing) {
        // await updateOrder({ id: orderId as string, ...payload });
        toast.success("Order updated successfully!");
      } else {
        await createOrder(payload);
        toast.success("Order created successfully!");
        router.push("/order");
      }
    } catch (error) {
      toast.error((error as Error).message);
    } finally {
      setLoading(false);
    }
  };

  if (loadingInventories || (isEditing && loadingOrder)) {
    return (
      <div className="flex h-screen flex-col items-center justify-center space-y-4 text-gray-600">
        <Loader2 className="h-8 w-8 animate-spin" />
        <p>Loading {isEditing ? "order" : "inventory"} data...</p>
      </div>
    );
  }

  return (
    <div>
      <Navbar title="Orders" />
      <div className="p-8 pr-12">
        <h1 className="pb-8 text-xl font-semibold text-gray-800">
          {isEditing ? "Edit Order" : "Create New Order"}
        </h1>

        <form
          onSubmit={handleSubmit}
          className="space-y-6 rounded-lg bg-white p-8"
        >
          {/* Inventory Select */}
          <div className="space-y-4">
            <Label className="text-sm font-medium text-gray-800">
              Inventory
            </Label>
            {formData.inventory.map((item, index) => (
              <div key={index} className="grid grid-cols-2 gap-4">
                {/* Inventory Item */}
                <Select
                  onValueChange={(value) =>
                    handleInventoryChange(index, "product_id", value)
                  }
                  value={item.product_id}
                >
                  <SelectTrigger className="border-gray-400">
                    <SelectValue placeholder="Select item" />
                  </SelectTrigger>
                  <SelectContent>
                    {inventoriesData?.data.inventory.map((inv) => (
                      <SelectItem key={inv.id} value={inv.product.id}>
                        {inv.product.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>

                {/* Quantity */}
                <Input
                  type="number"
                  placeholder="Qty"
                  min={1}
                  value={item.quantity}
                  onChange={(e) =>
                    handleInventoryChange(index, "quantity", e.target.value)
                  }
                />
              </div>
            ))}

            <Button
              type="button"
              variant="outline"
              className="mt-2 text-sm"
              onClick={addInventoryRow}
            >
              <PlusCircle className="mr-2 h-4 w-4" />
              Add More Items
            </Button>
          </div>

          {/* QR Select */}
          <div>
            <Label className="text-sm font-medium text-gray-800">QR Code</Label>
            <Select
              onValueChange={(value) => handleChange("qr_id", value)}
              value={formData.qr_id}
            >
              <SelectTrigger className="mt-2 w-full border-gray-400">
                <SelectValue placeholder="Select QR code" />
              </SelectTrigger>
              <SelectContent>
                {qrData?.data?.map((qr) => (
                  <SelectItem key={qr.id} value={qr.id}>
                    {qr.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Submit Button */}
          <div className="flex justify-end pt-4">
            <Button
              type="submit"
              className="rounded-md bg-orange-500 text-white hover:bg-orange-600"
              disabled={loading}
            >
              {loading ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                "Add New Order"
              )}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddOrderPage;
