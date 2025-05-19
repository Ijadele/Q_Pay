"use client";

import { useSearchParams, useRouter } from "next/navigation";
import { useState } from "react";
import {
  useCreateOrder,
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
import { PlusCircle, Loader2 } from "lucide-react";
import Link from "next/link";
import { toast } from "sonner";

const AddOrderPage = () => {
  const searchParams = useSearchParams();
  const router = useRouter();
  const id = searchParams.get("id");

  const { data: inventoriesData, isLoading: loadingInventories } = useGetInventories();
  const { data: orderData} = useGetOrderById(id || "");
  const { mutateAsync: createOrder } = useCreateOrder();

  const [formData, setFormData] = useState({
    inventory: [""],
    order_name: "",
    table: "",
  });

  const [loading, setLoading] = useState(false);

  // useEffect(() => {
  //   if (id && orderData) {
  //     setFormData({
  //       order_name: orderData.order_name || "",
  //       table: orderData.order_number || "",
  //       inventory: orderData.orderProducts?.map((op) => op.product_id) || [""],
  //     });
  //   }
  // }, [orderData, id]);

  const handleChange = (name: string, value: string) => {
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleInventoryChange = (index: number, value: string) => {
    const updated = [...formData.inventory];
    updated[index] = value;
    setFormData((prev) => ({ ...prev, inventory: updated }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.order_name || !formData.table || !formData.inventory.length) {
      toast.error("Please fill in all fields.");
      return;
    }

    setLoading(true);
    try {
      const inventoryList = inventoriesData?.data.inventory || [];
      const selectedInventories = formData.inventory.map((productId) => {
        const found = inventoryList.find((inv) => inv.product.id === productId);
        return {
          product_id: productId,
          quantity:
            orderData?.orderProducts?.find((op) => op.product_id === productId)?.quantity || 1,
          price: found?.product.price || 0,
        };
      });

      const totalAmount = selectedInventories.reduce(
        (acc, item) => acc + item.quantity * item.price,
        0,
      );

      const payload = {
        business_id: orderData?.business_id || "",
        total_amount: totalAmount,
        status: orderData?.status || "pending",
        products: selectedInventories.map(({ product_id, quantity }) => ({ product_id, quantity })),
        order_number: formData.table,
        order_name: formData.order_name,
      };

      await createOrder(payload);
      toast.success("Order created successfully!");
      router.push("/order");
    } catch (error) {
      toast.error((error as Error).message);
    } finally {
      setLoading(false);
    }
  };

  // if (id && loadingOrder) return <p className="p-8">Loading order...</p>;

  return (
    <div>
      <Navbar title="Orders" />
      <div className="p-8 pr-12">
        <h1 className="pb-8 text-xl font-semibold text-gray-800">
          Create New Order
        </h1>

        <form onSubmit={handleSubmit} className="space-y-6 rounded-lg bg-white p-8">
          {/* Inventory Select */}
          <div className="space-y-4">
            <Label className="text-sm font-medium text-gray-800">Inventory</Label>
            {formData.inventory.map((productId, index) =>
              loadingInventories ? (
                <div key={index} className="min-h-8">Loading...</div>
              ) : inventoriesData?.data.inventory.length ? (
                <Select
                  key={index}
                  onValueChange={(value) => handleInventoryChange(index, value)}
                  value={productId}
                >
                  <SelectTrigger className="mt-2 w-full border-gray-400">
                    <SelectValue placeholder="Select item from inventories" />
                  </SelectTrigger>
                  <SelectContent>
                    {inventoriesData.data.inventory.map((item) => (
                      <SelectItem key={item.id} value={item.product.id}>
                        {item.product.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              ) : (
                <div className="mt-2 rounded-md border p-4 text-sm text-gray-500">
                  <p>No inventory found.</p>
                  <Link href="/products" className="text-primary mt-2 flex items-center gap-2">
                    <PlusCircle className="h-4 w-4" />
                    <span>Add Products</span>
                  </Link>
                </div>
              )
            )}
          </div>

          {/* Customer Name */}
          <div>
            <Label className="text-sm font-medium text-gray-800">Order Name</Label>
            <Input
              placeholder="Enter Order Name"
              className="mt-2 border-gray-400"
              value={formData.order_name}
              onChange={(e) => handleChange("order_name", e.target.value)}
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
          {(inventoriesData?.data?.inventory?.length ?? 0) > 0 && (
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
          )}
        </form>
      </div>
    </div>
  );
};

export default AddOrderPage;