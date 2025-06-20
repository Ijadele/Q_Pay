/* eslint-disable @next/next/no-img-element */
// components/order/ReceiptModal.tsx
"use client";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Download } from "lucide-react";
import { useGetOrderById } from "@/services/order";

type ReceiptModalProps = {
  open: boolean;
  onClose: () => void;
  orderId: string | null;
};

export default function ReceiptModal({
  open,
  onClose,
  orderId,
}: ReceiptModalProps) {
  const { data, isLoading, error } = useGetOrderById(orderId ?? "");
  const order = data;
  if (!orderId || isLoading || error || !order) return null;

  const orderItems = order.orderProducts || [];

  // Subtotal: sum of (price × quantity)
  const subtotal = orderItems.reduce((sum, item) => {
    return sum + item.quantity * item.product.price;
  }, 0);

  const discount = 0; // Set this to actual value if available
  const tax = 0; // Set this to actual value if applicable

  const total = subtotal - discount + tax;

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-md rounded-2xl bg-white p-6 shadow-xl">
        <h2 className="text-center text-lg font-semibold text-gray-600">
          Selected Items
        </h2>
        <h3 className="text-center text-lg font-bold">Order ID {order.id}</h3>
        <p className="text-muted-foreground text-center text-sm">
          {new Date(order.createdAt).toLocaleString("en-GB", {
            day: "numeric",
            month: "short",
            year: "numeric",
            hour: "2-digit",
            minute: "2-digit",
            hour12: true,
          })}{" "}
          | Table {order.qr?.name}
        </p>

        <div className="m-auto w-4/5 border-t-2 border-dashed" />
        <table className="w-full text-sm">
          <thead className="">
            <tr>
              <th className="text-left">Items</th>
              <th className="text-center">Quantity</th>
              <th className="text-right">Price</th>
            </tr>
          </thead>
          <tbody>
            {order.orderProducts.map((item, i) => (
              <tr key={i}>
                <td>{item.product?.name}</td>
                <td className="text-center">x{item.quantity}</td>
                <td className="text-right">{item.product.price.toFixed(2)}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="m-auto w-4/5 border-t-2 border-dashed" />
        <div className="mt-2 space-y-1 text-sm">
          <div className="flex justify-between">
            <span>Subtotal</span>
            <span>{subtotal.toLocaleString()}</span>
          </div>
          <div className="flex justify-between">
            <span>Discount</span>
            <span>- {discount.toLocaleString()}</span>
          </div>
          <div className="flex justify-between">
            <span>Tax & Service Fees</span>
            <span>{tax.toLocaleString()}</span>
          </div>
          <div className="mt-2 flex justify-between font-bold">
            <span>Total Amount</span>
            <span>NGN {total.toLocaleString()}</span>
          </div>
        </div>

        {order.qr?.qr_data && (
          <div className="mt-4 flex flex-col items-end">
            <img
              src={order.qr.qr_data}
              alt={order.qr.name}
              className="h-24 w-24 rounded border"
            />

            <p className="text-right text-sm text-gray-500">Scan to Pay</p>
          </div>
        )}
        <Button className="mt-4 w-full bg-orange-500 hover:bg-orange-600">
          Print
          <Download className="mr-2 h-4 w-4" />
        </Button>
      </DialogContent>
    </Dialog>
  );
}
