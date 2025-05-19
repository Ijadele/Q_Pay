"use client";

import { Button } from "@/components/ui/button";
import {
  Trash2,
  SquarePen,
  ChevronLeft,
  ChevronRight,
  Loader2,
} from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import Navbar from "@/components/layout/navbar";
import { useEffect, useState } from "react";
import DeleteConfirmationModal from "@/components/productcard/DeleteconfirmationalModal";
import Link from "next/link";
import {
  useDeleteCategory,
  useGetCategories,
} from "@/services/products/category";
import { toast } from "sonner";
import { Input } from "@/components/ui/input";

const ItemCategoryPage = () => {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");

  const {
    data: categories,
    isLoading,
    isRefetching,
    refetch: refetchCategories,
  } = useGetCategories({ page, perPage: 10, search });
  const { mutate: deleteCategory, isPending: isDeleting } = useDeleteCategory();

  const [showDeleteModal, setShowDeleteModal] = useState(false);
  // const [showCannotDeleteModal, setShowCannotDeleteModal] = useState(false);
  // const [showSuccessModal, setshowSuccessModal] = useState(false);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const handleDeleteClick = (id: string) => {
    setSelectedId(id);
    setShowDeleteModal(true);
  };

  const handleConfirmDelete = () => {
    const category = categories?.category.find((cat) => cat.id === selectedId);
    if (category) {
      deleteCategory(category.id, {
        onSuccess: () => {
          toast.success("Category deleted successfully.");
          setShowDeleteModal(false);
        },
        onError: () => {
          toast.error("Error deleting category.");
          setShowDeleteModal(false);
        },
      });
    }
  };

  useEffect(() => {
    const handler = setTimeout(() => {
      refetchCategories();
    }, 500);

    return () => clearTimeout(handler);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [search]);

  useEffect(() => {
    refetchCategories();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page]);

  return (
    <div>
      <Navbar title="Product Categories" />
      <div className="p-6">
        {/* Header */}
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-xl font-semibold text-gray-800">Item Category</h2>
          <div className="flex items-center gap-6">
            {/* Search Bar */}
            <div className="relative">
              <Input
                type="search"
                placeholder="Search product name"
                className="bg-white py-5 pl-10"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
              <svg
                className="absolute top-1/2 left-3 -translate-y-1/2 transform text-gray-400"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.3-4.3" />
              </svg>
            </div>
            <Button className="bg-primary text-white">
              <Link href="/products/category/add">Add Category</Link>
            </Button>
          </div>
        </div>
        {/* Table */}
        <div
          className={`flex items-center justify-center py-2 ${isLoading || isRefetching ? "" : "hidden"}`}
        >
          <Loader2 className="animate-spin" />
        </div>
        <div className="rounded-md border bg-white">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="p-6 font-semibold text-gray-700">
                  Name
                </TableHead>
                <TableHead className="font-semibold text-gray-700">
                  Description
                </TableHead>
                <TableHead className="text-center font-semibold text-gray-700">
                  Action
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {categories?.category.map((item) => (
                <TableRow key={item.id}>
                  <TableCell className="p-6">{item.name}</TableCell>
                  <TableCell>{item.description}</TableCell>
                  <TableCell className="text-center">
                    <div className="inline-flex items-center overflow-hidden rounded-md border border-gray-300 bg-gray-200">
                      <Link href={`category/add?id=${item.id}`}>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="rounded-none border-r border-gray-300 text-gray-500 hover:bg-gray-100"
                        >
                          <SquarePen className="h-4 w-4" />
                        </Button>
                      </Link>
                      <Button
                        variant="destructive"
                        size="icon"
                        className="rounded-none bg-transparent text-red-500 hover:bg-gray-100"
                        onClick={() => handleDeleteClick(item.id)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>

        {/* Modals */}
        <DeleteConfirmationModal
          title="Delete Category"
          text="Do you really want to delete this product category?"
          open={showDeleteModal}
          onClose={() => setShowDeleteModal(false)}
          onConfirm={handleConfirmDelete}
          loading={isDeleting}
        />
        {/* <ReusableModal
          open={showCannotDeleteModal}
          title="Delete Category"
          imageSrc="/image/lockbin.svg"
          description="There are some products inside this category. So, you can’t delete this category. To delete this category, delete all the items first."
          buttonText="Ok! got it"
          onClose={() => setShowCannotDeleteModal(false)}
        /> */}

        {/* <ReusableModal
          open={showSuccessModal}
          title="Delete Category"
          imageSrc="/image/IconContainer.svg"
          description="Delete successful."
          buttonText="Ok! got it"
          onClose={() => setshowSuccessModal(false)}
        /> */}

        {/* Pagination */}
        {categories?.pagination.totalPages && (
          <div className="mt-4 flex items-center justify-end gap-6 text-sm text-gray-600">
            <span>
              Page {page} of {categories?.pagination.totalPages}
            </span>
            <div className="flex space-x-1">
              <Button
                variant="outline"
                size="icon"
                onClick={() => setPage((prev) => prev - 1)}
                disabled={page === 1}
              >
                <ChevronLeft className="h-4 w-4" />
              </Button>
              <Button
                variant="outline"
                size="icon"
                onClick={() => setPage((prev) => prev + 1)}
                disabled={page === categories?.pagination.totalPages}
              >
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ItemCategoryPage;
