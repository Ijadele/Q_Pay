"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useEffect, useRef, useState } from "react";
import {
  useCreateOrder,
  useGetOrderById,
  useUpdateOrderStatus,
} from "@/services/order";
import { useGetInventories } from "@/services/products/inventory";
import Navbar from "@/components/layout/navbar";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Command, CommandGroup } from "@/components/ui/command";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Loader2, ChevronDown, MinusCircle, PlusCircle } from "lucide-react";
import { toast } from "sonner";
import { useGetQrs } from "@/services/qr";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";

function LoadingSpinner() {
  return (
    <div className="flex h-[50vh] w-full items-center justify-center">
      <Loader2 className="h-8 w-8 animate-spin" />
    </div>
  );
}

function OrderForm() {
  const router = useRouter();
  const searchParams = useSearchParams(); // ✅ works only in client components
  const orderId = searchParams.get("id"); // ✅ safely get query param
  const isEditing = !!orderId;

  const { data: inventoriesData, isLoading: loadingInventories } =
    useGetInventories();
  const { data: qrData } = useGetQrs();
  const { data: existingOrderData, isLoading: loadingOrder } = useGetOrderById(
    orderId || "",
  );
  const { mutateAsync: createOrder } = useCreateOrder();
  const { mutateAsync: updateOrder } = useUpdateOrderStatus();

  const [formData, setFormData] = useState({
    inventory: [] as { product_id: string; quantity: number }[],
    order_name: "",
    qr_id: "",
  });
  const [loading, setLoading] = useState(false);
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (existingOrderData && inventoriesData && qrData) {
      setFormData({
        inventory: existingOrderData.orderProducts.map((item) => ({
          product_id: item.product.id,
          quantity: item.quantity,
        })),
        order_name: existingOrderData.order_name,
        qr_id: existingOrderData.qr?.id || existingOrderData.qr_id || "",
      });
    }
  }, [existingOrderData, inventoriesData, qrData]);

  const handleChange = (name: string, value: string) => {
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const toggleInventorySelection = (productId: string) => {
    setFormData((prev) => {
      const exists = prev.inventory.find(
        (item) => item.product_id === productId,
      );
      if (exists) {
        return {
          ...prev,
          inventory: prev.inventory.filter(
            (item) => item.product_id !== productId,
          ),
        };
      } else {
        return {
          ...prev,
          inventory: [
            ...prev.inventory,
            { product_id: productId, quantity: 1 },
          ],
        };
      }
    });
  };

  const updateInventoryQuantity = (productId: string, delta: number) => {
    setFormData((prev) => {
      const inventoryList = inventoriesData?.data.inventory || [];
      const maxQuantity =
        inventoryList.find((inv) => inv.product.id === productId)?.quantity ||
        0;

      const updated = prev.inventory.map((item) =>
        item.product_id === productId
          ? {
              ...item,
              quantity: Math.max(
                1,
                Math.min(item.quantity + delta, maxQuantity),
              ),
            }
          : item,
      );
      return { ...prev, inventory: updated };
    });
  };

  const getQuantity = (productId: string) => {
    return (
      formData.inventory.find((i) => i.product_id === productId)?.quantity || 0
    );
  };

  const selectedNames =
    inventoriesData?.data.inventory
      .filter((inv) =>
        formData.inventory.some((i) => i.product_id === inv.product.id),
      )
      .map((inv) => {
        const qty = formData.inventory.find(
          (i) => i.product_id === inv.product.id,
        )?.quantity;
        return `${inv.product.name} (Qty: ${qty})`;
      }) || [];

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
        await updateOrder({ id: orderId, ...payload });
        toast.success("Order updated successfully!");
      } else {
        await createOrder(payload);
        toast.success("Order created successfully!");
      }
      router.push("/order");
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
          className="space-y-6 rounded-lg bg-white p-8 shadow-md"
        >
          {/* Inventory Selection using command ui */}
          <div className="space-y-2">
            <Label className="text-sm font-medium text-gray-800">
              Inventory
            </Label>
            <Popover open={open} onOpenChange={setOpen}>
              <PopoverTrigger asChild>
                <Button
                  ref={triggerRef}
                  variant="outline"
                  role="combobox"
                  aria-expanded={open}
                  className="mt-2 w-full justify-between border-gray-400"
                >
                  <span
                    className={
                      selectedNames.length > 0 ? "opacity-100" : "opacity-50"
                    }
                  >
                    {selectedNames.length > 0
                      ? selectedNames.map((name, idx) => (
                          <span key={idx}>
                            {name}
                            {idx < selectedNames.length - 1 ? ", " : ""}
                          </span>
                        ))
                      : "Select inventory"}
                  </span>
                  <ChevronDown className="ml-2 h-4 w-4 opacity-50" />
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-[var(--radix-popover-trigger-width)] p-0">
                <Command>
                  <CommandGroup>
                    {inventoriesData?.data.inventory.map((inv) => {
                      const isSelected = formData.inventory.some(
                        (i) => i.product_id === inv.product.id,
                      );
                      const available = inv.quantity;
                      const currentQty = getQuantity(inv.product.id);
                      return (
                        <div
                          key={inv.id}
                          className="flex items-center justify-between rounded-md px-4 py-2"
                        >
                          <div className="flex items-center gap-3">
                            <Checkbox
                              checked={isSelected}
                              onCheckedChange={() =>
                                toggleInventorySelection(inv.product.id)
                              }
                              className="data-[state=checked]:bg-primary border-gray-300 data-[state=checked]:text-white"
                            />

                            <span className="text-sm font-medium text-gray-800">
                              {inv.product.name}
                            </span>
                            {available === 0 && (
                              <span className="ml-2 text-xs text-red-500">
                                (Out of stock)
                              </span>
                            )}
                          </div>
                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              className="rounded-full p-1 hover:bg-gray-200 disabled:opacity-50"
                              onClick={(e) => {
                                e.stopPropagation();
                                updateInventoryQuantity(inv.product.id, -1);
                              }}
                              disabled={!isSelected || currentQty <= 0}
                            >
                              <MinusCircle className="h-6 w-6 text-gray-600" />
                            </button>
                            <span className="w-4 text-center text-sm">
                              {currentQty}
                            </span>
                            <button
                              type="button"
                              className="rounded-full p-1 hover:bg-gray-200 disabled:opacity-50"
                              onClick={(e) => {
                                e.stopPropagation();
                                updateInventoryQuantity(inv.product.id, 1);
                              }}
                              disabled={!isSelected || currentQty >= available}
                            >
                              <PlusCircle className="h-6 w-6 text-gray-600" />
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </CommandGroup>
                </Command>
              </PopoverContent>
            </Popover>
          </div>

          {/* QR Select */}
          <div>
            <Label className="text-sm font-medium text-gray-800">QR Code</Label>
            <Select
              key={formData.qr_id} // Reset select when qr_id changes
              onValueChange={(value) => handleChange("qr_id", value)}
              value={formData.qr_id || ""}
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

                {!qrData?.data?.some((qr) => qr.id === formData.qr_id) &&
                  formData.qr_id && (
                    <SelectItem value={formData.qr_id} disabled>
                      QR (Unavailable)
                    </SelectItem>
                  )}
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
              ) : isEditing ? (
                "Update Order"
              ) : (
                "Add New Order"
              )}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default function OrderPage() {
  return (
    <Suspense fallback={<LoadingSpinner />}>
      <OrderForm />
    </Suspense>
  );
}
