"use client";
import React, { useState, useRef, useEffect, use } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import {
  useCreateProduct,
  useUpdateProduct,
} from "@/services/products/products";
import { useGetCategories } from "@/services/products/category";
import { Loader2, PlusCircle } from "lucide-react";
import { InventoryType } from "@/__types__/inventory";
import { CategoriesDropdown } from "./category-dropdown";

// Zod schema for form validation
const formSchema = z.object({
  name: z.string().min(1, "Product name is required"),
  description: z.string().optional(),
  price: z.number().min(0, "Price must be a positive number"),
  quantity: z.number().min(1, "Quantity must be at least 1"),
  category_id: z.string().min(1, "Category is required"),
  currency: z.string().min(1, "Currency is required"),
  sku: z.string().min(1, "Product sku is required"),
  expiryDate: z.string().optional(),
  unit: z.string().optional(),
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
      reset({
        name: updateData.product.name,
        description: updateData.product.description,
        price: updateData.product.price,
        quantity: updateData.quantity,
        category_id: updateData.product.category_id,
        currency: "NGN",
        sku: updateData.product.sku,
        expiryDate: updateData.product.expiryDate,
        unit: updateData.product.unit,
      });
      setPreview(updateData.product.image || null);
    } else {
      reset(); // also reset if updateData is undefined
      setPreview(null);
    }
  }, [updateData, reset]);

  const updateCategory = (categoryId: string) => {
    setValue("category_id", categoryId);
  };

  useEffect(() => {
    setOpen(openModal || false);
  }, [openModal]);

  const handleDiscardForm = () => {
    console.log("Discarding form");
    reset({
      name: "",
      description: "",
      price: 0,
      quantity: 1,
      category_id: "",
      currency: "",
      sku: "",
      expiryDate: "",
      unit: "",
    });
    setPreview(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
    setFile(null);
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
      formData.append("currency", data.currency);
      formData.append("expiryDate", data.expiryDate || "");
      formData.append("unit", data.unit || "");
      formData.append("image", file || "");
      formData.append("sku", data.sku || "");

      if (updateData) {
        console.log("id");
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
      toast.success("Product created successfully!");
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
            className="flex items-center justify-center gap-4"
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => {
              e.preventDefault();
              const file = e.dataTransfer.files[0];
              if (file) {
                const reader = new FileReader();
                reader.onload = () => setPreview(reader.result as string);
                reader.readAsDataURL(file);
              }
            }}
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

          <div className="flex items-center gap-4">
            <label className="w-32 text-sm font-medium text-gray-600">
              Product Name:
            </label>
            <Input
              className="flex-1 text-sm"
              placeholder="Enter currency"
              {...register("name")}
            />
            {errors.currency && (
              <p className="text-sm text-red-500">{errors.currency.message}</p>
            )}
          </div>

          <div className="flex items-center gap-4">
            <label className="w-32 text-sm font-medium text-gray-600">
              Product Category:
            </label>
            <CategoriesDropdown
              udpateCategory={updateCategory}
              categoryId={updateData?.product.category_id || ""}
            />
            {errors.category_id && (
              <p className="text-sm text-red-500">
                {errors.category_id.message}
              </p>
            )}
          </div>

          <div className="flex items-center gap-4">
            <label className="w-32 text-sm font-medium text-gray-600">
              Description:
            </label>
            <textarea
              className="h-10 flex-1 resize-none rounded-md border px-3 py-2 text-sm outline-none"
              placeholder="Enter product description"
              {...register("description")}
            />
          </div>

          <div className="flex items-center gap-4">
            <label className="w-32 text-sm font-medium text-gray-600">
              Currency:
            </label>
            <Input
              className="flex-1 text-sm"
              placeholder="Enter currency"
              {...register("currency")}
            />
            {errors.currency && (
              <p className="text-sm text-red-500">{errors.currency.message}</p>
            )}
          </div>

          <div className="flex items-center gap-4">
            <label className="w-32 text-sm font-medium text-gray-600">
              Buying Price:
            </label>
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

          <div className="flex items-center gap-4">
            <label className="w-32 text-sm font-medium text-gray-600">
              Quantity:
            </label>
            <Input
              className="flex-1 text-sm"
              placeholder="Enter product quantity"
              type="number"
              {...register("quantity", { valueAsNumber: true })}
            />
            {errors.quantity && (
              <p className="text-sm text-red-500">{errors.quantity.message}</p>
            )}
          </div>

          <div className="flex items-center gap-4">
            <label className="w-32 text-sm font-medium text-gray-600">
              Unit:
            </label>
            <Input
              className="flex-1 text-sm"
              placeholder="Enter product unit"
              {...register("unit")}
            />
            {errors.unit && (
              <p className="text-sm text-red-500">{errors.unit.message}</p>
            )}
          </div>

          <div className="flex items-center gap-4">
            <label className="w-32 text-sm font-medium text-gray-600">
              Expiry Date:
            </label>
            <Input
              className="flex-1 text-sm"
              placeholder="Enter expiry date"
              type="date"
              {...register("expiryDate")}
            />
          </div>

          <div className="flex items-center gap-4">
            <label className="w-32 text-sm font-medium text-gray-600">
              Product SKU:
            </label>
            <Input
              className="flex-1 text-sm"
              placeholder="Enter expiry date"
              {...register("sku")}
            />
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
