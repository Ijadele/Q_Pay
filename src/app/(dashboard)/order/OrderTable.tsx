/* Full OrderTable component with checkbox support, bulk delete/edit functionality */

"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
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
import {
  ChevronLeft,
  ChevronRight,
  Filter,
  Loader2,
  Pencil,
  Plus,
  ReceiptText,
  Search,
  Trash2,
} from "lucide-react";
import {
  useDeleteOrder,
  useGetOrders,
  useUpdateOrderStatus,
} from "@/services/order";
import { StatusBadge } from "@/components/order/StatusBadge";
import ReusableModal from "@/components/productcard/ReusableModal";
import DeleteConfirmationModal from "@/components/productcard/DeleteconfirmationalModal";
import EmptyOrderState from "@/components/order/EmptyOrder";
import { FaBagShopping } from "react-icons/fa6";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { FilterToolbar } from "@/components/order/filters/FilterToolbar";
import { EditOrderStatusDialog } from "@/components/order/EditOrderStatus";
import { BulkEditOrderStatusDialog } from "@/components/order/BulkEditOrderStatus";
import { Order } from "@/__types__/order";
import ReceiptModal from "@/components/order/ReceiptModal";
import { OrderActionMenu } from "@/components/order/OrderActionMenu";
import { useRouter } from "next/navigation";

interface OrderTableProps {
  compact?: boolean;
}

export default function OrderTable({ compact = false }: OrderTableProps) {
  const router = useRouter();
  const [filters, setFilters] = useState({
    page: 1,
    search: "",
    status: "",
    categoryIds: "",
    startDate: "",
    endDate: "",
  });
  const limit = 10;
  const { page, search, status, categoryIds, startDate, endDate } = filters;

  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  //eslint-disable-next-line
  const [selectedOrderId, setSelectedOrderId] = useState<string | null>(null);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [showReceiptModal, setShowReceiptModal] = useState(false);
  const [receiptOrder, setReceiptOrder] = useState<string | null>(null);

  const handleOpenReceipt = (order: Order) => {
    setReceiptOrder(order.id);
    setShowReceiptModal(true);
  };

  const updateFilters = (updated: Partial<typeof filters>) => {
    setFilters((prev) => ({ ...prev, ...updated }));
  };

  const { data, refetch, isLoading, isError } = useGetOrders({
    page,
    perPage: limit,
    search,
    status,
    categoryIds,
    startDate,
    endDate,
  });

  const orders = data?.data.rows || [];
  const visibleOrders = compact ? orders.slice(0, 3) : orders;
  const totalCount = data?.data.count || 0;
  const totalPages = Math.ceil(totalCount / limit);

  const { mutate: deleteOrder } = useDeleteOrder();

   const handleDeleteClick = (id: string) => {
    setSelectedOrderId(id);
    setShowDeleteModal(true);
  };

  const handleConfirmDelete = () => {
    if (!selectedOrderId) return;
    deleteOrder(selectedOrderId, {
      onSuccess: () => {
        refetch();
        setShowDeleteModal(false);
        setShowSuccessModal(true);
        setSelectedOrderId(null);
      },
    });
  };

  useEffect(() => {
    if (!compact) {
      const handler = setTimeout(() => refetch(), 500);
      return () => clearTimeout(handler);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page, search, status, categoryIds, startDate, endDate]);

  return (
    <div>
      <div className="space-y-4 rounded-xl bg-white p-6">
        {!isLoading &&
        !isError &&
        orders.length === 0 &&
        !search &&
        !status &&
        !categoryIds &&
        !startDate &&
        !endDate ? (
          <EmptyOrderState
            title="No Orders Yet?"
            description="Add products to your store and start selling to see orders here."
            buttonElement={
              <Link href="/order/create">
                <Button className="bg-primary rounded-xl text-white hover:bg-orange-600">
                  <Plus className="mr-2 h-4 w-4" /> New Order
                </Button>
              </Link>
            }
            icon={<FaBagShopping size={24} className="text-gray-400" />}
          />
        ) : (
          <>
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold">Customer Orders</h2>
              {!compact ? (
                <div className="flex items-center gap-2">
                  <div className="relative">
                    <Search
                      size={20}
                      className="text-muted-foreground absolute top-2.5 left-2.5"
                    />
                    <Input
                      className="pl-10"
                      placeholder="Search"
                      value={filters.search}
                      onChange={(e) =>
                        updateFilters({ search: e.target.value, page: 1 })
                      }
                    />
                  </div>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button
                        variant="outline"
                        className="border-2 border-zinc-500 text-zinc-500"
                      >
                        <Filter className="mr-2" /> Filter
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="w-auto py-2">
                      <FilterToolbar
                        filters={filters}
                        updateFilters={updateFilters}
                      />
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              ) : (
                <Link
                  href="/order"
                  className="text-primary pr-12 text-center text-sm"
                >
                  See All
                </Link>
              )}
            </div>

            <div className="overflow-hidden rounded-xl py-8">
              <Table>
                <TableHeader>
                  <TableRow>
                    {[
                      "Order Date",
                      "Items",
                      "QR Code",
                      "Order Total",
                      "Status",
                      "Receipt",
                      "Actions"
                    ].map((header) => (
                      <TableHead key={header} className="text-center">
                        {header}
                      </TableHead>
                    ))}
                  </TableRow>
                </TableHeader>
                <TableBody className="*:text-center">
                  {isLoading ? (
                    <TableRow>
                      <TableCell colSpan={7}>
                        <div className="flex items-center justify-center py-4">
                          <Loader2 className="animate-spin" />
                        </div>
                      </TableCell>
                    </TableRow>
                  ) : visibleOrders.length === 0 ? (
                    <TableRow>
                      <TableCell
                        colSpan={7}
                        className="text-muted-foreground py-10 text-center"
                      >
                        No results found for your search/filter.
                      </TableCell>
                    </TableRow>
                  ) : (
                    visibleOrders.map((order) => (
                      <TableRow key={order.id}>
                        <TableCell>
                          {new Date(order.createdAt).toLocaleDateString(
                            "en-GB",
                            {
                              day: "numeric",
                              month: "short",
                              year: "numeric",
                            },
                          )}
                        </TableCell>
                        <TableCell>
                          {(() => {
                            const names = order.orderProducts.map((op) => op.product?.name ?? "Unnamed Product");
                            const display = names.slice(0, 2).join(", ");
                            const extra = names.length > 2 ? "..." : "";
                            const fullList = names.join(", ");
                            return (
                              <div title={fullList} className="truncate max-w-[200px]">
                                {display}
                                {extra && `, ${extra}`}
                              </div>
                            );
                          })()}
                        </TableCell>
                        <TableCell>
                          {order.qr?.name || "No QR Code"}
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
                          <button onClick={() => handleOpenReceipt(order)}>
                            <ReceiptText className="cursor-pointer hover:text-orange-600" />
                          </button>
                        </TableCell>
                        <TableCell>
                          <OrderActionMenu
                            onEdit={() => router.push(`/order/create?id=${order.id}`)}
                            onDelete={() => handleDeleteClick(order.id)}
                          />
                        </TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
            </div>

            {/* Modals */}
            <ReceiptModal
              open={showReceiptModal}
              onClose={() => setShowReceiptModal(false)}
              orderId={receiptOrder}
            />
            <DeleteConfirmationModal
              open={showDeleteModal}
              onClose={() => setShowDeleteModal(false)}
              onConfirm={handleConfirmDelete}
              title="Delete Order(s)?"
              text="Are you sure you want to delete the selected order(s)?"
            />
            <ReusableModal
              open={showSuccessModal}
              onClose={() => setShowSuccessModal(false)}
              title="Delete Order"
              imageSrc="/image/IconContainer.svg"
              description="Delete Successful"
              buttonText="Ok! Got it"
            />
          </>
        )}
      </div>
      {!compact && (
        <div className="flex items-center justify-between pt-4">
          <div />

          <div className="text-muted-foreground flex items-center gap-2 text-sm">
            <p>
              Page {page} of {totalPages}
            </p>
            <Button
              variant="outline"
              size="icon"
              onClick={() => updateFilters({ page: Math.max(page - 1, 1) })}
              disabled={page <= 1}
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              onClick={() =>
                updateFilters({ page: Math.min(page + 1, totalPages) })
              }
              disabled={page >= totalPages}
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
