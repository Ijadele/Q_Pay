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
import React, { useEffect, useState } from "react";
import { toast } from "sonner";

const AddCategory = () => {
  const { mutateAsync: createCategory } = useCreateCategory();
  const { mutateAsync: updateCategory } = useUpdateCategory();
  const [loading, setLoading] = useState(false);

  const id = useSearchParams()?.get("id");

  const { data: category } = useGetCategoryById(id ? id : "");

  const [formData, setFormData] = useState({
    name: category?.category[0].name || "",
    description: category?.category[0].description || "",
  });

  useEffect(() => {
    if (category) {
      setFormData({
       name: category?.category[0].name,
       description: category?.category[0].description,
      });
    }
  }, [category]);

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
        const response = await updateCategory({
          id,
          data: formData,
        });
        toast.success("Category updated successfully!");
        window.location.href = "/products/category";
        return;
      }

      const response = await createCategory(formData);
      toast.success("Category created successfully!");
      window.location.href = "/products/category";
    } catch (error) {
      toast.error((error as Error).message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <Navbar title="Products" />
      <div className="p-6">
        <h2 className="pb-8 text-xl font-semibold text-gray-800">Category</h2>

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
};

export default AddCategory;
