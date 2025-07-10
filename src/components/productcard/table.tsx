/* eslint-disable jsx-a11y/alt-text */
/* eslint-disable @next/next/no-img-element */
"use client";

import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Trash2,
  // FileText,
  Pencil,
  Loader2,
  PlusCircle,
  ChevronRight,
  ChevronLeft,
} from "lucide-react";

import React, { useEffect, useState } from "react";
import { useDeleteProduct } from "@/services/products/products";
import { useGetInventories } from "@/services/products/inventory";
import AddInventory from "./add-inventory";
import DeleteConfirmationModal from "./DeleteconfirmationalModal";
import { toast } from "sonner";
import InventoryStatCard from "@/components/productcard/card";

export default function ProductTable() {
  const [page, setPage] = useState(1);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [open, setOpen] = useState(false);

  const {
    data: inventories,
    isLoading,
    isRefetching,
    refetch,
  } = useGetInventories({
    page,
    perPage: 10,
  });

  useEffect(() => {
    refetch();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page]);

  const { mutateAsync: deleteProduct, isPending: isDeleting } =
    useDeleteProduct();

  const handleConfirmDelete = () => {
    if (!selectedId) {
      toast.error("No product selected for deletion.");
      return;
    }
    if (selectedId) {
      deleteProduct(selectedId, {
        onSuccess: () => {
          toast.success("Product deleted successfully.");
          setShowDeleteModal(false);
          refetch();
        },
        onError: () => {
          toast.error("Error deleting Product.");
          setShowDeleteModal(false);
        },
      });
    }
  };

  const onClose = () => {
    setOpen(false);
    setSelectedId(null);
  };

  return (
    <div className="flex flex-col gap-4 p-4 md:p-8">
      <div className="flex justify-end py-2" onClick={() => setOpen(true)}>
        <Button className="flex items-center" onClick={() => setOpen(true)}>
          <PlusCircle />
          Add an Item
        </Button>
      </div>
      <DeleteConfirmationModal
        title="Delete Product"
        text="Do you really want to delete this product?"
        open={showDeleteModal}
        onClose={() => setShowDeleteModal(false)}
        onConfirm={handleConfirmDelete}
        loading={isDeleting}
      />
      <AddInventory
        updateData={inventories?.data.inventory.find(
          (item) => item.product_id === selectedId,
        )}
        openModal={open}
        onClose={onClose}
      />
      <InventoryStatCard />
      <div>
        {(isRefetching || isLoading) && (
          <div className="flex items-center justify-center py-4">
            <Loader2 className="animate-spin" />
          </div>
        )}
        <div className="rounded-lg border">
          <Table className="rounded-lg bg-white">
            <TableHeader className="">
              <TableRow className="text-gray-600 *:p-4 *:text-center">
                <TableHead>Image</TableHead>
                <TableHead>Product Name</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Price</TableHead>
                <TableHead>Quantity</TableHead>
                {/* <TableHead>Overview</TableHead> */}
                <TableHead>Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {inventories?.data?.inventory.map((inventory) => (
                <TableRow
                  key={inventory.id}
                  className="border-b *:px-4 *:py-2 *:text-center"
                >
                  <TableCell>
                    <img
                      src={
                        inventory.product.image
                          ? inventory.product.image
                          : "/images/placeholder.png"
                      }
                      className="mx-auto size-12 object-cover"
                    />
                  </TableCell>
                  <TableCell>{inventory.product.name}</TableCell>
                  <TableCell>{inventory.product.category_id}</TableCell>
                  <TableCell>{inventory.product.price}</TableCell>
                  <TableCell>{inventory.quantity}</TableCell>
                  <TableCell className="flex space-x-2">
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={() => {
                        setSelectedId(inventory.id);
                        setOpen(true);
                      }}
                    >
                      <Pencil className="size-4" />
                    </Button>
                    <Button
                      variant="destructive"
                      size="icon"
                      onClick={() => {
                        setSelectedId(inventory.product_id);
                        setShowDeleteModal(true);
                      }}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
        {!(isRefetching || isLoading) &&
          !inventories?.data?.inventory.length && (
            <div className="flex items-center justify-center py-12">
              <Button
                variant="secondary"
                className="text-md flex items-center text-black"
                onClick={() => setOpen(true)}
              >
                <PlusCircle />
                Add an Item
              </Button>
            </div>
          )}
        {/* Pagination */}
        {!isLoading &&
          inventories &&
          inventories?.data?.pagination?.totalPages !== 0 && (
            <div className="mt-4 flex items-center justify-end gap-6 text-sm text-gray-600">
              <span>
                Page {page} of {inventories?.data?.pagination?.totalPages}{" "}
              </span>
              <div className="flex space-x-1">
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => setPage(page - 1)}
                  disabled={page === 1}
                >
                  <ChevronLeft className="h-4 w-4" />
                </Button>
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => setPage(page + 1)}
                  disabled={
                    page >= (inventories?.data?.pagination?.totalPages || 0)
                  }
                >
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </div>
            </div>
          )}
      </div>
    </div>
  );
}
