"use client";
import { PlusCircle } from "lucide-react";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useGetCategories } from "@/services/products/category";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

interface Props {
  udpateCategory: (id: string) => void;
  categoryId: string;
  onclose: () => void;
}

export function CategoriesDropdown({
  udpateCategory,
  categoryId,
  onclose,
}: Props) {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const { data: categories } = useGetCategories();
  const router = useRouter();

  const handleNavigation = () => {
    router.push("/products/category/add");
    onclose();
  };

  useEffect(() => {
    udpateCategory(selectedCategory ?? "");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedCategory]);

  useEffect(() => {
    setSelectedCategory(categoryId || "");
  }, [categoryId]);

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild className="flex flex-1 items-start">
        <div
          className={`"cursor-pointer rounded-md border p-2 text-sm ${selectedCategory ? "text-zinc-800" : "text-gray-500"}`}
        >
          {selectedCategory
            ? categories?.category.find(
                (category) => category.id === selectedCategory,
              )?.name
            : "Select Category"}
        </div>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuGroup>
          {categories?.category.map((category) => (
            <DropdownMenuItem
              key={category.id}
              className="cursor-pointer hover:bg-zinc-100"
              onClick={() => setSelectedCategory(category.id)}
            >
              {category.name}
            </DropdownMenuItem>
          )) ?? <p className="py-4">No categories found</p>}
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuItem>
          <div
            className="flex items-center gap-2 py-2"
            onClick={handleNavigation}
          >
            <PlusCircle />
            <span>Add Category</span>
          </div>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
