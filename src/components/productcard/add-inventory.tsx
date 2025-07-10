"use client";
import React, { useState, useRef, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import {
  useCreateProduct,
  useUpdateProduct,
} from "@/services/products/products";
import { Loader2 } from "lucide-react";
import { InventoryType } from "@/__types__/inventory";
import { CategoriesDropdown } from "./category-dropdown";
import { cn } from "@/lib/utils";

const formSchema = z.object({
  name: z.string().min(1, "Product name is required"),
  description: z.string().optional(),
  price: z.number().min(0, "Price must be a positive number"),
  quantity: z.number().min(1, "Quantity must be at least 1"),
  category_id: z.string().min(1, "Category is required"),
  // currency: z.string().min(1, "Currency is required"),
  sku: z.string().min(1, "Product sku is required"),
  expiryDate: z.string().optional(),
  // unit: z.string().optional(),
});

type FormData = z.infer<typeof formSchema>;

interface AddInventoryProps {
  updateData?: InventoryType | undefined;
  openModal?: boolean;
  onClose: () => void;
}

const AddInventory = ({
  updateData,
  openModal = false,
  onClose,
}: AddInventoryProps) => {
  const [open, setOpen] = useState(false);
  const [preview, setPreview] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [file, setFile] = useState<File | null>(null);
  const [resetCategory, setResetCategory] = useState(0);

  useEffect(() => {
    setOpen(openModal || false);
  }, [openModal]);

  const { mutateAsync: createProduct } = useCreateProduct();
  const { mutateAsync: updateProduct } = useUpdateProduct();

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<FormData>({
    resolver: zodResolver(formSchema),
  });

  useEffect(() => {
    if (updateData) {
      setValue("name", updateData.product.name);
      setValue("description", updateData.product.description);
      setValue("price", updateData.product.price);
      setValue("quantity", updateData.quantity);
      setValue("category_id", updateData.product.category_id);
      // setValue("currency", "NGN");
      setValue("sku", updateData.product.sku);
      setValue("expiryDate", updateData.product.expiryDate);
      // setValue("unit", updateData.product.unit);
      setPreview(updateData.product.image || null);
    }
    // else {
    //   reset(); // also reset if updateData is undefined
    //   setPreview(null);
    // }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [updateData]);

  const updateCategory = (categoryId: string) => {
    setValue("category_id", categoryId);
  };

  useEffect(() => {
    setOpen(openModal || false);
  }, [openModal]);

  const handleDiscardForm = () => {
    // if (updateData) return;
    reset();
    setPreview(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
    setFile(null);
    setResetCategory((prev) => prev + 1);
  };

  const onSubmit = async (data: FormData) => {
    if (!file && !updateData) {
      toast.error("Please upload an image.");
      return;
    }
    try {
      const formData = new FormData();
      formData.append("name", data.name);
      formData.append("description", data.description || "");
      formData.append("price", data.price.toString());
      formData.append("quantity", data.quantity.toString());
      formData.append("category_id", data.category_id);
      formData.append("currency", "NGN");
      formData.append("expiryDate", data.expiryDate || "");
      formData.append("unit", "grams");
      formData.append("image", file || "");
      formData.append("sku", data.sku || "");

      if (updateData) {
        await updateProduct({
          id: updateData?.product.id || "",
          data: {
            ...data,
          },
        });
      } else {
        await createProduct(formData);
      }

      handleDiscardForm();
      toast.success(
        updateData
          ? "Product updated successfully!"
          : "Product created successfully!",
      );
      setOpen(false);
      onClose();
    } catch (error) {
      toast.error("Error creating product: " + (error as Error).message);
    }
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setFile(file);
      const reader = new FileReader();
      reader.onload = () => setPreview(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  return (
    <Sheet
      open={open}
      onOpenChange={(val) => {
        if (!val) {
          reset();
          setPreview(null);
          if (fileInputRef.current) {
            fileInputRef.current.value = "";
          }
          setFile(null);
          onClose();
        }
      }}
    >
      <SheetContent className="overflow-y-auto px-8 pb-4 sm:max-w-none lg:w-1/3">
        <SheetHeader>
          <SheetTitle className="text-center text-xl font-semibold">
            {updateData ? "Update Product" : "New Product"}
          </SheetTitle>
        </SheetHeader>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          {/* Image Upload */}
          <div
            className="flex items-center gap-4"
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => {
              e.preventDefault();
              const file = e.dataTransfer.files[0];
              if (file) {
                const reader = new FileReader();
                reader.onload = () => setPreview(reader.result as string);
                reader.readAsDataURL(file);
                setFile(file);
              }
            }}
          >
            <div
              className="flex h-20 w-20 cursor-pointer items-center justify-center rounded-md border-2 border-dashed"
              onClick={() => fileInputRef.current?.click()}
            >
              {preview ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={preview}
                  className="h-full w-full rounded-md object-cover"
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

          <div className="flex items-center gap-4">
            <label
              className={cn("w-32 text-sm font-medium text-gray-600", {
                "border-red-500": !!errors.name,
              })}
            >
              Product Name:
            </label>
            <div className="flex-1">
              <Input
                className={cn("text-sm", {
                  "border-red-500": !!errors.name,
                })}
                placeholder="Enter currency"
                {...register("name")}
              />
              {errors.name && (
                <p className="text-sm text-red-500">{errors.name.message}</p>
              )}
            </div>
          </div>

          <div className="flex items-center gap-4">
            <label className="w-32 text-sm font-medium text-gray-600">
              Product Category:
            </label>
            <div className="flex-1">
              <CategoriesDropdown
                udpateCategory={updateCategory}
                categoryId={updateData?.product.category_id || ""}
                onclose={() => setOpen(false)}
                triggerReset={resetCategory}
              />
              {errors.category_id && (
                <p className="text-sm text-red-500">
                  {errors.category_id.message}
                </p>
              )}
            </div>
          </div>

          <div className="flex items-center gap-4">
            <label className="w-32 text-sm font-medium text-gray-600">
              Description:
            </label>
            <div className="flex-1">
              <Input
                className="text-sm"
                placeholder="Enter product description"
                {...register("description")}
              />
              {errors.description && (
                <p className="text-sm text-red-500">
                  {" "}
                  {errors.description.message}{" "}
                </p>
              )}
            </div>
          </div>

          <div className="flex items-center gap-4">
            <label className="w-32 text-sm font-medium text-gray-600">
              Buying Price:
            </label>
            <div className="flex-1">
              <Input
                className="flex-1 text-sm"
                placeholder="Enter buying price"
                type="number"
                {...register("price", { valueAsNumber: true })}
              />
              {errors.price && (
                <p className="text-sm text-red-500">{errors.price.message}</p>
              )}
            </div>
          </div>

          <div className="flex items-center gap-4">
            <label className="w-32 text-sm font-medium text-gray-600">
              Quantity:
            </label>
            <div className="flex-1">
              <Input
                className="flex-1 text-sm"
                placeholder="Enter product quantity"
                type="number"
                {...register("quantity", { valueAsNumber: true })}
              />
              {errors.quantity && (
                <p className="text-sm text-red-500">
                  {errors.quantity.message}
                </p>
              )}
            </div>
          </div>

          <div className="flex items-center gap-4">
            <label className="w-32 text-sm font-medium text-gray-600">
              Expiry Date:
            </label>
            <div className="flex-1">
              <div className="flex-1">
                <Input
                  className="text-sm"
                  placeholder="Enter expiry date"
                  type="date"
                  {...register("expiryDate")}
                />
                {errors.expiryDate && (
                  <p className="text-sm text-red-500">
                    {errors.expiryDate.message}
                  </p>
                )}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <label className="w-32 text-sm font-medium text-gray-600">
              Product SKU:
            </label>
            <div className="flex-1">
              <Input
                className="flex-1 text-sm"
                placeholder="Enter sku"
                {...register("sku")}
              />
              {errors.sku && (
                <p className="text-sm text-red-500">{errors.sku.message}</p>
              )}
            </div>
          </div>

          {/* Footer Buttons */}
          <div className="mt-4 flex justify-end gap-4">
            <Button
              className="border-gray-400"
              variant="outline"
              type="button"
              onClick={handleDiscardForm}
            >
              Discard
            </Button>
            <Button
              className="bg-primary min-w-24 text-white"
              type="submit"
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <Loader2 className="animate-spin" />
              ) : updateData ? (
                "Update Product"
              ) : (
                "Add Product"
              )}
            </Button>
          </div>
        </form>
      </SheetContent>
    </Sheet>
  );
};

export default AddInventory;
