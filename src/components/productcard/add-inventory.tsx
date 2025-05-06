"use client";
import React, { useState, useRef } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { toast } from "sonner";
import { useCreateProduct } from "@/services/products/products";

// Zod schema for form validation
const formSchema = z.object({
  name: z.string().min(1, "Product name is required"),
  category_id: z.string().min(1, "Category is required"),
  description: z.string().optional(),
  currency: z.string().min(1, "Currency is required"),
  price: z.number().min(0, "Price must be a positive number"),
  quantity: z.number().min(1, "Quantity must be at least 1"),
  unit: z.string().min(1, "Unit is required"),
  expiryDate: z.string().optional(),
});

type FormData = z.infer<typeof formSchema>;

const AddInventory = () => {
  const [open, setOpen] = useState(false);
  const [preview, setPreview] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const { mutateAsync: createProduct } = useCreateProduct();

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
    reset,
  } = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      category_id: "",
      description: "",
      currency: "",
      price: 0,
      quantity: 1,
      unit: "",
      expiryDate: "",
    },
  });

  const onSubmit = async (data: FormData) => {
    try {
      // const response = await createProduct(data);
      handleDiscardForm();
      toast.success("Product created successfully!");
    } catch (error) {
      toast.error("Error creating product: " + (error as Error).message);
    }
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => setPreview(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  const handleDiscardForm = () => {
    reset();
    setPreview(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button
          variant="ghost"
          className="text-md flex items-center text-black"
        >
          Add an Item
        </Button>
      </SheetTrigger>
      <SheetContent className="w-full max-w-3xl px-4 py-2">
        <SheetHeader>
          <SheetTitle className="text-center text-lg font-semibold">
            New Product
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

          {/* Form Fields */}
          <div className="flex gap-4">
            <label className="w-32 font-medium text-gray-600">
              Product Name:
            </label>
            <div className="flex flex-col gap-1">
              <Input
                className="flex-1"
                placeholder="Enter product name"
                {...register("name")}
              />
              {errors.name && (
                <p className="text-xs text-red-500">{errors.name.message}</p>
              )}
            </div>
          </div>

          <div className="flex items-center gap-4">
            <label className="w-32 font-medium text-gray-600">Category:</label>
            <Select onValueChange={(value) => setValue("category_id", value)}>
              <SelectTrigger className="border-input focus:ring-primary placeholder:text-muted-foreground h-10 flex-1 rounded-md border bg-transparent px-3 text-sm transition-colors focus:ring-1 focus:outline-none">
                <SelectValue placeholder="Enter product category" />
              </SelectTrigger>
              <SelectContent>
                {/* Replace with dynamic category data */}
                <SelectItem value="1">Category 1</SelectItem>
                <SelectItem value="2">Category 2</SelectItem>
              </SelectContent>
            </Select>
            {errors.category_id && (
              <p className="text-sm text-red-500">
                {errors.category_id.message}
              </p>
            )}
          </div>

          <div className="flex items-center gap-4">
            <label className="w-32 font-medium text-gray-600">
              Description:
            </label>
            <textarea
              className="h-10 flex-1 resize-none rounded-md border px-3 py-2 text-sm outline-none"
              placeholder="Enter product description"
              {...register("description")}
            />
          </div>

          <div className="flex items-center gap-4">
            <label className="w-32 font-medium text-gray-600">Currency:</label>
            <Input
              className="flex-1"
              placeholder="Enter currency"
              {...register("currency")}
            />
            {errors.currency && (
              <p className="text-sm text-red-500">{errors.currency.message}</p>
            )}
          </div>

          <div className="flex items-center gap-4">
            <label className="w-32 font-medium text-gray-600">
              Buying Price:
            </label>
            <Input
              className="flex-1"
              placeholder="Enter buying price"
              type="number"
              {...register("price", { valueAsNumber: true })}
            />
            {errors.price && (
              <p className="text-sm text-red-500">{errors.price.message}</p>
            )}
          </div>

          <div className="flex items-center gap-4">
            <label className="w-32 font-medium text-gray-600">Quantity:</label>
            <Input
              className="flex-1"
              placeholder="Enter product quantity"
              type="number"
              {...register("quantity", { valueAsNumber: true })}
            />
            {errors.quantity && (
              <p className="text-sm text-red-500">{errors.quantity.message}</p>
            )}
          </div>

          <div className="flex items-center gap-4">
            <label className="w-32 font-medium text-gray-600">Unit:</label>
            <Input
              className="flex-1"
              placeholder="Enter product unit"
              {...register("unit")}
            />
            {errors.unit && (
              <p className="text-sm text-red-500">{errors.unit.message}</p>
            )}
          </div>

          <div className="flex items-center gap-4">
            <label className="w-32 font-medium text-gray-600">
              Expiry Date:
            </label>
            <Input
              className="flex-1"
              placeholder="Enter expiry date"
              type="date"
              {...register("expiryDate")}
            />
          </div>

          {/* Footer Buttons */}
          <div className="mt-4 flex justify-end gap-4">
            <Button className="border-gray-400" variant="outline" type="button">
              Discard
            </Button>
            <Button className="bg-primary text-white" type="submit">
              Add Product
            </Button>
          </div>
        </form>
      </SheetContent>
    </Sheet>
  );
};

export default AddInventory;
