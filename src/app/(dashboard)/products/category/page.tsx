"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Pencil, Trash2, Search, SquarePen } from "lucide-react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import Navbar from "@/components/layout/navbar";
import { use, useState } from "react";
import DeleteConfirmationModal from "@/components/productcard/DeleteconfirmationalModal";
import CannotDeleteModal from "@/components/productcard/ReusableModal";
import Link from "next/link";
import ReusableModal from "@/components/productcard/ReusableModal";

const categories = [
  { id: 1, name: "Jollof Jalamaya Rice", description: "Food Product", hasItems: true },
  { id: 2, name: "Jollof Jalamaya Rice", description: "Food Product", hasItems: true },
  { id: 3, name: "Jollof Jalamaya Rice", description: "Food Product", hasItems: true },
  { id: 4, name: "Jollof Jalamaya Rice", description: "Food Product", hasItems: true },
  { id: 5, name: "Jollof Jalamaya Rice", description: "Food Product", hasItems: true },
];

  const ItemCategoryPage = () => {
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [showCannotDeleteModal, setShowCannotDeleteModal] = useState(false);
  const [showSuccessModal, setshowSuccessModal] = useState(false)
  const [selectedId, setSelectedId] = useState<number | null>(null);

  const handleDeleteClick = (id: number) => {
    setSelectedId(id);
    setShowDeleteModal(true);
  }

  const handleConfirmDelete = () => {
    const category = categories.find(cat => cat.id === selectedId)
    
    if (category?.hasItems) {
      // Show the "cannot delete" modal
      setShowDeleteModal(false);
      setTimeout(() => setShowCannotDeleteModal(true), 200)
    } else {
      // Proceed with deletion
      console.log("Deleted category id:", selectedId);
      setShowDeleteModal(false)
      setTimeout(() => setshowSuccessModal(true), 200); // show success modal
    }
  };
  return (
    <div>
    <Navbar title="Products" />
    <div className="p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-semibold text-gray-800">Item Category</h2>
        <div className="flex gap-6">
          {/* Search Bar */}
        <div className="flex items-center space-x-2 mb-4">
          <Button variant="outline" className="bg-transparent text-gray-400 border-gray-400 flex items-center gap-1">
            <Search size={16} />
            Search
          </Button>
        </div>
          <Button className="bg-primary text-white"><Link href='/products/category/add'>Add Category</Link></Button>
        </div>
      </div>
      {/* Table */}
      <div className="border bg-white rounded-md">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="p-6 font-semibold text-gray-700">Name</TableHead>
              <TableHead className="font-semibold text-gray-700">Description</TableHead>
              <TableHead className="text-center font-semibold text-gray-700">Action</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {categories.map((item) => (
              <TableRow key={item.id}>
                <TableCell className="p-6">{item.name}</TableCell>
                <TableCell>{item.description}</TableCell>
                <TableCell className="text-center">
                  <div className="inline-flex items-center rounded-md overflow-hidden bg-gray-200 border border-gray-300">
                    <Button
                      variant="ghost"
                      size="icon"
                      className="border-r border-gray-300 text-gray-500 rounded-none hover:bg-gray-100"
                    >
                      <SquarePen className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="destructive"
                      size="icon"
                      className="text-red-500 rounded-none bg-transparent hover:bg-gray-100"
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
       text="Do you really want to delete this order"
        open={showDeleteModal}
        onClose={() => setShowDeleteModal(false)}
        onConfirm={handleConfirmDelete}
      />
      <ReusableModal
        open={showCannotDeleteModal}
        title="Delete Category"
        imageSrc="/image/lockbin.svg"
        description="There are some products inside this category. So, you can’t delete this category. To delete this category, delete all the items first."
        buttonText="Ok! got it"
        onClose={() => setShowCannotDeleteModal(false)}
      />

      <ReusableModal
        open={showSuccessModal}
        title="Delete Category"
        imageSrc="/image/IconContainer.svg"
        description="Delete successful."
        buttonText="Ok! got it"
        onClose={() => setshowSuccessModal(false)}
      />

      {/* Pagination */}
      <div className="flex justify-end gap-6 items-center mt-4 text-sm text-gray-600">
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
}

export default ItemCategoryPage;
