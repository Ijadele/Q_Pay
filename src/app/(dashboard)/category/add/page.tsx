"use client";

import Navbar from "@/components/layout/navbar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  useCreateCategory,
  useGetCategoryById,
  useUpdateCategory,
} from "@/services/products/category";
import { Loader2 } from "lucide-react";
import { useSearchParams } from "next/navigation";
import React, { Suspense, useEffect, useState } from "react";
import { toast } from "sonner";

function LoadingSpinner() {
  return (
    <div className="flex h-[50vh] w-full items-center justify-center">
      <Loader2 className="h-8 w-8 animate-spin" />
    </div>
  );
}

function CategoryForm() {
  const { mutateAsync: createCategory } = useCreateCategory();
  const { mutateAsync: updateCategory } = useUpdateCategory();
  const [loading, setLoading] = useState(false);
  const searchParams = useSearchParams();
  const id = searchParams?.get("id") || "";
  const { data: categoryData } = useGetCategoryById(id);

  const [formData, setFormData] = useState({
    name: "",
    description: "",
  });

  useEffect(() => {
    if (categoryData) {
      setFormData({
        name: categoryData.name || "",
        description: categoryData.description || "",
      });
    }
  }, [categoryData]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.description) {
      toast.error("Please fill in all fields.");
      return;
    }
    setLoading(true);
    try {
      if (id) {
        await updateCategory({
          id,
          data: formData,
        });
        toast.success("Category updated successfully!");
        window.location.href = "/category";
        return;
      }

      await createCategory(formData);
      toast.success("Category created successfully!");
      window.location.href = "/category";
    } catch (error) {
      toast.error((error as Error).message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <Navbar title="Category" />
      <div className="p-6">
        {/* <h2 className="pb-8 text-xl font-semibold text-gray-800">Category</h2> */}

        <form
          onSubmit={handleSubmit}
          className="space-y-6 rounded-lg bg-white p-6"
        >
          <div>
            <Label htmlFor="name">Name</Label>
            <Input
              id="name"
              name="name"
              className="mt-2"
              placeholder="Diaries"
              value={formData.name}
              onChange={handleChange}
            />
          </div>

          {/* <div>
            <Label htmlFor="prefix">Prefix</Label>
            <Input
              id="prefix"
              name="prefix"
              className="mt-2"
              placeholder="DRX"
              value={formData.prefix}
              onChange={handleChange}
            />
          </div> */}

          <div>
            <Label htmlFor="description">Description</Label>
            <Textarea
              id="description"
              name="description"
              className="mt-2 min-h-32 resize-none"
              placeholder="Write descriptions, separate by comma (,)"
              value={formData.description}
              onChange={handleChange}
            />
          </div>

          <div className="flex justify-end pb-6">
            <Button
              type="submit"
              className="bg-primary min-w-16 text-white hover:bg-orange-600"
              disabled={loading}
            >
              {loading ? (
                <Loader2 className="animate-spin" />
              ) : id ? (
                "Update Category"
              ) : (
                "Add Category"
              )}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default function AddCategoryPage() {
  return (
    <Suspense fallback={<LoadingSpinner />}>
      <CategoryForm />
    </Suspense>
  );
}
