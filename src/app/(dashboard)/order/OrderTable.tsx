"use client";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Filter,
  ListFilter,
  Search,
  Send,
  RefreshCcw,
  ChevronDown,
  Files,
} from "lucide-react";
import { useCallback, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Order } from "@/__types__/order";
import { useDeleteOrder } from "@/services/order";
import { StatusBadge } from "@/components/order/StatusBadge";
import { OrderActionMenu } from "@/components/order/OrderActionMenu";
import ReusableModal from "@/components/productcard/ReusableModal";
import DeleteConfirmationModal from "@/components/productcard/DeleteconfirmationalModal";
import { FilterToolbar } from "@/components/order/filters/FilterToolbar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface OrderTableProps {
  orders: Order[];
  isLoading: boolean;
  isError: boolean;
  page: number;
  setPage?: (page: number) => void;
  totalPages: number;
  refetchOrders: () => void;
  onDeleteOrder: (deletedOrder: Order) => void;
}

export default function OrderTable({
  orders,
  isLoading,
  isError,
  page,
  totalPages,
  refetchOrders,
  onDeleteOrder,
}: OrderTableProps) {
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [selectedOrderId, setSelectedOrderId] = useState<string | null>(null);
  const { mutate: deleteOrder } = useDeleteOrder({ page });
  const router = useRouter();
  const searchParams = useSearchParams();

  const [filterOpen, setFilterOpen] = useState(false);

  const handleCopy = (text: string) => navigator.clipboard.writeText(text);

  const [activeFilters, setActiveFilters] = useState({
    date: false,
    orderType: false,
    orderStatus: false,
    main: false,
  });

  const toggleFilter = (key: keyof typeof activeFilters) => {
    if (key === "main") {
      router.push("/order"); // reset all query params
    } else {
      setActiveFilters((prev) => ({ ...prev, [key]: !prev[key] }));
    }
  };

  const updateQueryParam = useCallback(
    (key: string, value: string | undefined) => {
      const params = new URLSearchParams(searchParams.toString());
      if (!value) {
        params.delete(key);
      } else {
        params.set(key, value);
      }
      router.push(`/order?${params.toString()}`);
    },
    [router, searchParams],
  );

  const handleDeleteClick = (id: string) => {
    setSelectedOrderId(id);
    setShowDeleteModal(true);
  };

  const handleConfirmDelete = () => {
    if (!selectedOrderId) return;
    deleteOrder(selectedOrderId, {
      onSuccess: () => {
        const deleted = orders.find((order) => order.id === selectedOrderId);
        if (deleted) onDeleteOrder(deleted);
        refetchOrders();
        setShowDeleteModal(false);
        setShowSuccessModal(true);
        setSelectedOrderId(null);
      },
    });
  };

  return (
    <div className="space-y-4 rounded-xl bg-white p-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold">Customer Orders</h2>
        <div className="flex items-center gap-2">
          <div className="relative">
            <Search
              size={20}
              className="text-muted-foreground absolute top-2.5 left-2.5"
            />
            <Input
              className="pl-10"
              placeholder="Search"
              defaultValue={searchParams.get("search") || ""}
              onChange={(e) => updateQueryParam("search", e.target.value)}
            />
          </div>
          {/* <Button
            variant="outline"
            size="sm"
            className="text-zinc-500 border-2 border-zinc-500"
            // onClick={() => toggleFilter("main")}
          >
            <Filter className="mr-2" /> Filter
          </Button> */}

          {/* ⬇️ Filter Button with Dropdown ⬇️ */}
          <DropdownMenu onOpenChange={setFilterOpen}>
            <DropdownMenuTrigger asChild>
              <Button
                variant="outline"
                size="sm"
                className="border-2 border-zinc-500 text-zinc-500"
              >
                <Filter className="mr-2" /> Filter
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-auto p-0">
              <FilterToolbar
                toggleFilter={toggleFilter}
                activeFilters={activeFilters}
              />
            </DropdownMenuContent>
          </DropdownMenu>
          <Button
            variant="outline"
            size="sm"
            className="border-2 border-zinc-500 text-zinc-500"
          >
            <Send className="mr-2" /> Share
          </Button>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-hidden rounded-xl">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead />
              {[
                "Order Name",
                "Order Date",
                "Items",
                "QR",
                "Order Total",
                "Status",
                "Actions",
              ].map((header) => (
                <TableHead key={header} className="border-b">
                  <div className="flex items-center gap-1 text-center">
                    {header} <ListFilter size={16} />
                  </div>
                </TableHead>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody>
            {isLoading ? (
              // carry the emptystate around here
              // There is no handling of refetching
              // include loading spinner
              <TableRow>
                <TableCell colSpan={7}>Loading...</TableCell>
              </TableRow>
            ) : isError ? (
              <TableRow>
                <TableCell colSpan={7} className="text-red-500">
                  Error loading orders.
                </TableCell>
              </TableRow>
            ) : orders.length === 0 ? (
              <TableRow>
                <TableCell colSpan={7}>No orders found.</TableCell>
              </TableRow>
            ) : (
              orders.map((order) => (
                <TableRow key={order.id}>
                  <TableCell>
                    <input type="checkbox" />
                  </TableCell>
                  <TableCell>{order.order_name}</TableCell>
                  <TableCell>
                    {new Date(order.createdAt).toLocaleDateString("en-GB", {
                      day: "2-digit",
                      month: "short",
                      year: "numeric",
                    })}
                  </TableCell>
                  <TableCell>
                    {order.orderProducts.map((op, i) => (
                      <div key={i}>{op.product?.name ?? "Unnamed Product"}</div>
                    ))}
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      {order.order_number}
                      <Files
                        size={14}
                        className="cursor-pointer"
                        onClick={() => handleCopy(order.order_number)}
                      />
                    </div>
                  </TableCell>
                  <TableCell>
                    ₦
                    {order.total_amount.toLocaleString("en-NG", {
                      minimumFractionDigits: 2,
                    })}
                  </TableCell>
                  <TableCell>
                    <StatusBadge status={order.status} />
                  </TableCell>
                  <TableCell>
                    <OrderActionMenu
                      // onEdit={() => router.push(`/order/create?edit=true&id=${order.id}`)}
                      onEdit={() => console.log()}
                      onDelete={() => handleDeleteClick(order.id)}
                    />
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>

      {/* Delete Confirmation */}
      <DeleteConfirmationModal
        open={showDeleteModal}
        onClose={() => setShowDeleteModal(false)}
        onConfirm={handleConfirmDelete}
        title="Delete Order?"
        text="Do you really want to delete this order?"
      />

      {/* Success Modal */}
      <ReusableModal
        open={showSuccessModal}
        onClose={() => setShowSuccessModal(false)}
        title="Delete Order"
        imageSrc="/image/IconContainer.svg"
        description="Delete Successful"
        buttonText="Ok! Got it"
      />

      {/* Pagination */}
      <div className="text-muted-foreground flex items-center justify-end pt-2 text-sm">
        <p className="mr-4">
          Page {page} of {totalPages}
        </p>
        <div className="flex gap-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => updateQueryParam("page", String(page - 1))}
            disabled={page <= 1}
          >
            ←
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => updateQueryParam("page", String(page + 1))}
            disabled={page >= totalPages}
          >
            →
          </Button>
        </div>
      </div>
    </div>
  );
}
