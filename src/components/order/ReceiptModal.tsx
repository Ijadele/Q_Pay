// components/order/ReceiptModal.tsx
"use client";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Download } from "lucide-react";
import { Order } from "@/__types__/order";
import QRCode from "react-qr-code";

type ReceiptModalProps = {
  open: boolean;
  onClose: () => void;
  order: Order | null;
};

export default function ReceiptModal({
  open,
  onClose,
  order,
}: ReceiptModalProps) {
  if (!order) return null;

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
          | Table {order.order_name}
        </p>

        <div className="m-auto w-4/5 border-t-2 border-dashed"></div>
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
        <div className="m-auto w-4/5 border-t-2 border-dashed"></div>
        <div className="mt-2 space-y-1 text-sm">
          <div className="flex justify-between">
            <span>Subtotal</span>
            <span>{order.total_amount.toLocaleString()}</span>
          </div>
          <div className="flex justify-between">
            <span>Discount</span>
            <span className="text-red-500">
              -{order.business_id.toLocaleString()}
            </span>
          </div>
          <div className="flex justify-between">
            <span>Tax & Service Fees</span>
            <span>{order.status.toLocaleString()}</span>
          </div>
          <div className="mt-2 flex justify-between font-bold">
            <span>Total Amount</span>
            <span>NGN {order.total_amount.toLocaleString()}</span>
          </div>
        </div>

        <div className="mt-4 flex justify-end">
          <QRCode className="h-30 w-30" value={`https://www.example.com/`} />
        </div>
        <p className="text-right text-sm text-gray-500">Scan to Pay</p>

        <Button className="mt-4 w-full bg-orange-500 hover:bg-orange-600">
          Print
          <Download className="mr-2 h-4 w-4" />
        </Button>
      </DialogContent>
    </Dialog>
  );
}
