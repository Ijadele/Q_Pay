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
import { Trash2, FileText, SquarePen, Pencil } from "lucide-react";
import { Input } from "../../../components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../../../components/ui/dialog";
import React, { useRef, useState } from "react";
import {
  Select,
  SelectContent,
  SelectTrigger,
  SelectValue,
  SelectItem,
} from "../../../components/ui/select";
import {
  useCreateProduct,
  useDeleteProduct,
  useGetProducts,
  useUpdateProduct,
} from "@/services/products/products";
import { useGetCategories } from "@/services/products/category";
import { CreateOrUpdateProductType } from "@/__types__/products";
import { useGetInventories } from "@/services/products/inventory";

const ProductTable = () => {
  const [open, setOpen] = useState(false);
  const [preview, setPreview] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { data: inventories } = useGetInventories();
  const { mutate: createProduct } = useCreateProduct();
  const { mutate: deleteProduct } = useDeleteProduct();
  const { mutate: updateProduct } = useUpdateProduct();
  const { data: categoryData } = useGetCategories();

  const [formData, setFormData] = useState<CreateOrUpdateProductType & { currency?: string}>({
    name: "",
    sku: "",
    description: "",
    image: "",
    price: 0,
    category_id: "",
    business_id: "",
    currency: "",
  });

  const handleFile = (file: File) => {
    if (!file) return;
    const imageUrl = URL.createObjectURL(file);
    setPreview(imageUrl);
    setFormData((prev) => ({ ...prev, image: file }));
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      handleFile(file);
    }
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    const file = e.dataTransfer.files?.[0];
    if (file) {
      handleFile(file);
    }

    const handleSubmit = () => {
      createProduct(formData as any, {
        onSuccess: () => {
          setOpen(false);
          setPreview(null);
        },
      });
    };
    
    const handleDelete = (id: string) => {
      deleteProduct(id);
    };
    
    const handleEdit = (id: string) => {
      updateProduct({
        id,
        data: {
          name: "Updated Name", 
          price: 99.99,
        },
      });
    };
    

    return (
      <div className="p-6">
        <div className="rounded-lg border">
          <Table className="rounded-lg bg-white">
            <TableHeader>
              <TableRow className="text-gray-600 *:p-4 *:text-center">
                <TableHead>Image</TableHead>
                <TableHead>Product Name</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Price</TableHead>
                <TableHead>Quantity</TableHead>
                <TableHead>Overview</TableHead>
                <TableHead>Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {inventories?.data.inventory.map((inventory) => (
                <TableRow
                  key={inventory.id}
                  className="border-b *:px-4 *:py-2 *:text-center"
                >
                  <TableCell>
                    <img
                      src={
                        typeof inventory.product.image === "string"
                          ? inventory.product.image
                          : URL.createObjectURL(inventory.product.image)
                      }
                      alt={inventory.product.name}
                      className="mx-auto size-12 object-cover"
                    />
                  </TableCell>
                  <TableCell>{inventory.product.name}</TableCell>
                  <TableCell>{inventory.product.category}</TableCell>
                  <TableCell>{inventory.product.price}</TableCell>
                  <TableCell>{inventory.quantity}</TableCell>
                  <TableCell>
                    <FileText className="cursor-pointer text-gray-500" />
                  </TableCell>
                  <TableCell className="flex space-x-2">
                    <Button variant="outline" size="icon">
                      <Pencil className="h-4 w-4" />
                    </Button>
                    <Button variant="destructive" size="icon">
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
        {/* Add an Item Button - Opens Modal */}
        <div className="mt-4 flex justify-center">
          {/* Add an Item Button - Opens Modal */}
          <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
              <Button
                variant="ghost"
                className="text-md flex cursor-pointer items-center text-black"
              >
                <SquarePen className="size-[30px]" />
                <span className="text-md">Add an Item</span>
              </Button>
            </DialogTrigger>

            {/* Modal Content */}
            <DialogContent className="w-full max-w-2xl">
              <DialogHeader>
                <DialogTitle className="text-md text-center font-semibold text-gray-600">
                  New Product
                </DialogTitle>
              </DialogHeader>

              {/* Scrollable Form */}
              <div className="max-h-[70vh] overflow-y-auto px-2">
                <form className="space-y-4">
                  {/* Image Upload */}
                  <div
                    className="flex items-center justify-center gap-4"
                    onDragOver={handleDragOver}
                    onDrop={handleDrop}
                  >
                    <div
                      className="flex h-20 w-20 cursor-pointer items-center justify-center rounded-md border-2 border-dashed"
                      onClick={() => fileInputRef.current?.click()}
                    >
                      {preview ? (
                        <img
                          src={preview}
                          className="h-full w-full object-cover"
                          alt="Preview"
                        />
                      ) : (
                        <span className="text-sm text-gray-400">Upload</span>
                      )}
                      <input
                        type="file"
                        ref={fileInputRef}
                        onChange={handleImageChange}
                        hidden
                      />
                    </div>
                    <p className="text-sm text-gray-400">
                      Drag or click to upload image
                    </p>
                  </div>

                  {/* Form Fields */}
                  <div className="flex items-center gap-4">
                    <label className="w-32 font-medium text-gray-600">
                      Product Name:
                    </label>
                    <Input
                      className="flex-1"
                      placeholder="Enter product name"
                      value={formData.name}
                      onChange={(e) =>
                        setFormData((prev) => ({
                          ...prev,
                          name: e.target.value,
                        }))
                      }
                    />
                  </div>

                  <div className="flex items-center gap-4">
                    <label className="w-32 font-medium text-gray-600">
                      Category:
                    </label>
                    <Select
                      value={formData.category_id}
                      onValueChange={(value) =>
                        setFormData((prev) => ({ ...prev, category_id: value }))
                      }
                    >
                      <SelectTrigger className="border-input focus:ring-primary placeholder:text-muted-foreground h-10 flex-1 rounded-md border bg-transparent px-3 text-sm transition-colors focus:ring-1 focus:outline-none">
                        <SelectValue placeholder="Enter product category" />
                      </SelectTrigger>
                      <SelectContent>
                        {categoryData?.map((cat) => (
                          <SelectItem key={cat.id} value={cat.id}>
                            {cat.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="flex items-center gap-4">
                    <label className="w-32 font-medium text-gray-600">
                      Description:
                    </label>
                    <textarea
                      className="h-10 flex-1 resize-none rounded-md border px-3 py-2 text-sm outline-none"
                      placeholder="Enter product description"
                    />
                  </div>

                  <div className="flex items-center gap-4">
                    <label className="w-32 font-medium text-gray-600">
                      Currency:
                    </label>
                    <Input
                      className="flex-1"
                      placeholder="Enter currency"
                      value={formData.description}
                      onChange={(e) =>
                        setFormData((prev) => ({
                          ...prev,
                          description: e.target.value,
                        }))
                      }
                    />
                  </div>

                  <div className="flex items-center gap-4">
                    <label className="w-32 font-medium text-gray-600">
                      Buying Price:
                    </label>
                    <Input
                      className="flex-1"
                      placeholder="Enter buying price"
                      value={formData.price}
                      onChange={(e) =>
                        setFormData((prev) => ({
                          ...prev,
                          price: Number(e.target.value),
                        }))
                      }
                    />
                  </div>

                  <div className="flex items-center gap-4">
                    <label className="w-32 font-medium text-gray-600">
                      Quantity:
                    </label>
                    <Input
                      className="flex-1"
                      placeholder="Enter product quantity"
                    />
                  </div>

                  <div className="flex items-center gap-4">
                    <label className="w-32 font-medium text-gray-600">
                      Unit:
                    </label>
                    <Input
                      className="flex-1"
                      placeholder="Enter product unit"
                    />
                  </div>

                  <div className="flex items-center gap-4">
                    <label className="w-32 font-medium text-gray-600">
                      Expiry Date:
                    </label>
                    <Input className="flex-1" placeholder="Enter expiry date" />
                  </div>
                </form>
              </div>

              {/* Footer Buttons */}
              <DialogFooter className="mt-2">
                <Button
                  className="border-gray-400"
                  variant="outline"
                  onClick={() => setOpen(false)}
                >
                  Discard
                </Button>
                <Button className="bg-primary text-white">Add Product</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
      </div>
    );
  };
}

export default ProductTable;