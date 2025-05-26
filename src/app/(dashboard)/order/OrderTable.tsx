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
import { Loader2, Plus, Search, Send } from "lucide-react";
import { useEffect, useState } from "react";
import { useDeleteOrder, useGetOrders, useUpdateOrderStatus } from "@/services/order";
import { StatusBadge } from "@/components/order/StatusBadge";
import { OrderActionMenu } from "@/components/order/OrderActionMenu";
import ReusableModal from "@/components/productcard/ReusableModal";
import DeleteConfirmationModal from "@/components/productcard/DeleteconfirmationalModal";
import EmptyOrderState from "@/components/order/EmptyOrder";
import { FaBagShopping } from "react-icons/fa6";
import Link from "next/link";
import { Order } from "@/__types__/order";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export default function OrderTable() {
  const [filters, setFilters] = useState({
    page: 1,
    search: "",
    status: "",
    type: "",
    date: "",
  });

  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [selectedOrderId, setSelectedOrderId] = useState<string | null>(null);
  const [showEditModal, setShowEditModal] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [newStatus, setNewStatus] = useState<Order["status"] | "">("");

  const updateFilters = (updated: Partial<typeof filters>) => {
    setFilters((prev) => ({ ...prev, ...updated }));
  };

  const limit = 10;
  const { page, search, status, type, date } = filters;

  const { data, refetch, isLoading, isError } = useGetOrders({
    page,
    perPage: limit,
    search,
    status,
    type,
    date,
  });

  const orders = data?.data.rows || [];
  const totalCount = data?.data.count || 0;
  const totalPages = Math.ceil(totalCount / limit);

  const { mutate: deleteOrder } = useDeleteOrder({ page });
  const updateOrderStatus = useUpdateOrderStatus();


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
    const handler = setTimeout(() => {
      refetch();
    }, 500);
    return () => clearTimeout(handler);
  }, [page, search, status, type, date]);

  return (
     <div className="space-y-4 rounded-xl bg-white p-6">
      {/* Empty State */}
      {!isLoading && !isError && orders.length === 0 && !search && !status && !type && !date ?  (
          <EmptyOrderState
            title="No Orders Yet?"
            description="Add products to your store and start selling to see orders here."
            buttonElement={
              <Link href="/order/create">
                <Button className="bg-primary rounded-xl hover:bg-orange-600 text-white">
                  <Plus className="w-4 h-4 mr-2" />
                  New Order
                </Button>
              </Link>
            }
            icon={<FaBagShopping size={24} className="text-gray-400" />}
          />
        )
       : (
        <>
          {/* Page Header */}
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
                  value={filters.search}
                  onChange={(e) => updateFilters({ search: e.target.value, page: 1 })}
                />
              </div>
              {/* <Button
//             variant="outline"
//             size="sm"
//             className="text-zinc-500 border-2 border-zinc-500"
//             // onClick={() => toggleFilter("main")}
//           >
//             <Filter className="mr-2" /> Filter
//           </Button> */}
                {/* ⬇️ Filter Button with Dropdown ⬇️ */}
          {/* <DropdownMenu onOpenChange={setFilterOpen}>
//             <DropdownMenuTrigger asChild>
//               <Button
//                 variant="outline"
//                 size="sm"
//                 className="border-2 border-zinc-500 text-zinc-500"
//               >
//                 <Filter className="mr-2" /> Filter
//               </Button>
//             </DropdownMenuTrigger>
//             <DropdownMenuContent align="end" className="w-auto p-0">
//               <FilterToolbar
//                 // toggleFilter={toggleFilter}
//                 // activeFilters={activeFilters}
//               />
//             </DropdownMenuContent>
//           </DropdownMenu> */}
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
                    <TableHead key={header} className="border-b text-center">
                      {header}
                    </TableHead>
                  ))}
                </TableRow>
              </TableHeader>
              <TableBody className="*:text-center">
                {isLoading ? (
                  <TableRow>
                    <TableCell colSpan={8}>
                      <div className="flex justify-center items-center py-4">
                        <Loader2 className="animate-spin" />
                      </div>
                    </TableCell>
                  </TableRow>
                ) : isError ? (
                  <TableRow>
                    <TableCell colSpan={8} className="text-red-500">
                      Error loading orders.
                    </TableCell>
                  </TableRow>
                  ) : orders.length === 0 ? (
              <TableRow>
                <TableCell colSpan={7} className="text-center py-10">
                  {search || status || type || date ? (
                    <div className="text-sm text-muted-foreground">
                      No results found for your search/filter.
                    </div>
                  ) : null}
                </TableCell>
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
                      <TableCell>{order.order_number}</TableCell>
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
                           onEdit={() => {
                              setSelectedOrder(order);       // Save order data
                              setNewStatus(order.status);    // Preload current status
                              setShowEditModal(true);        // Show modal
                            }}
                          onDelete={() => handleDeleteClick(order.id)}
                        />
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>

          {/* Pagination */}
          <div className="text-muted-foreground flex items-center justify-end pt-2 text-sm">
            <p className="mr-4">
              Page {filters.page} of {totalPages}
            </p>
            <div className="flex gap-2">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => updateFilters({ page: Math.max(filters.page - 1, 1) })}
                disabled={filters.page <= 1}
              >
                ←
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() =>
                  updateFilters({ page: Math.min(filters.page + 1, totalPages) })
                }
                disabled={filters.page >= totalPages}
              >
                →
              </Button>
            </div>
          </div>
        </>
      )}

      {/* Delete Modal */}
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

      <ReusableModal
        open={showEditModal}
        onClose={() => setShowEditModal(false)}
        title="Update Order Status"
        description={`Change status for "${selectedOrder?.order_name}"`}
        buttonText="Update Status"
        onButtonClick={() => {
          console.log("Clicked Update");

          if (!selectedOrder || !newStatus) {
            console.warn("Missing order or status");
            return;
          }

          updateOrderStatus.mutate(
            { id: selectedOrder.id, status: newStatus },
            {
              onSuccess: () => {
                console.log("Update success!");
                setShowEditModal(false);
                setSelectedOrder(null);
              },
            }
          );
        }}
      >
        <Select
          value={newStatus}
          onValueChange={(value) => setNewStatus(value as Order["status"])}
        >
          <SelectTrigger>
            <SelectValue placeholder="Select status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="pending">Pending</SelectItem>
            {/* <SelectItem value="processing">Processing</SelectItem> */}
            <SelectItem value="completed">Completed</SelectItem>
            <SelectItem value="canceled">Cancelled</SelectItem>
            {/* <SelectItem value="ret">Returned</SelectItem> */}
            {/* <SelectItem value="DAMAGED">Damaged</SelectItem> */}
          </SelectContent>
        </Select>
      </ReusableModal>

    </div>
  );
}