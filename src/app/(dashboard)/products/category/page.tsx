"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Pencil, Trash2, Search, SquarePen } from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import Navbar from "@/components/layout/navbar";
import { use, useState } from "react";
import DeleteConfirmationModal from "@/components/productcard/DeleteconfirmationalModal";
import CannotDeleteModal from "@/components/productcard/ReusableModal";
import Link from "next/link";
import ReusableModal from "@/components/productcard/ReusableModal";
import {
  useDeleteCategory,
  useGetCategories,
} from "@/services/products/category";
import { toast } from "sonner";

const ItemCategoryPage = () => {
  const { data: categories } = useGetCategories();
  const { mutate: deleteCategory, isPending: isDeleting } = useDeleteCategory();

  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [showCannotDeleteModal, setShowCannotDeleteModal] = useState(false);
  const [showSuccessModal, setshowSuccessModal] = useState(false);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const handleDeleteClick = (id: string) => {
    setSelectedId(id);
    setShowDeleteModal(true);
  };

  const handleConfirmDelete = () => {
    const category = categories?.find((cat) => cat.id === selectedId);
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
  return (
    <div>
      <Navbar title="Products" />
      <div className="p-6">
        {/* Header */}
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-xl font-semibold text-gray-800">Item Category</h2>
          <div className="flex gap-6">
            {/* Search Bar */}
            <div className="mb-4 flex items-center space-x-2">
              <Button
                variant="outline"
                className="flex items-center gap-1 border-gray-400 bg-transparent text-gray-400"
              >
                <Search size={16} />
                Search
              </Button>
            </div>
            <Button className="bg-primary text-white">
              <Link href="/products/category/add">Add Category</Link>
            </Button>
          </div>
        </div>
        {/* Table */}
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
              {categories?.map((item) => (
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
        <div className="mt-4 flex items-center justify-end gap-6 text-sm text-gray-600">
          <span>Page 1 of 10</span>
          <div className="flex space-x-1">
            <Button variant="outline" size="icon">
              &lt;
            </Button>
            <Button variant="outline" size="icon">
              &gt;
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ItemCategoryPage;
