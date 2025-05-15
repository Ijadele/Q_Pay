"use client";
import {
  Cloud,
  CreditCard,
  Github,
  Keyboard,
  LifeBuoy,
  LogOut,
  Mail,
  MessageSquare,
  Plus,
  PlusCircle,
  Settings,
  User,
  UserPlus,
  Users,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuPortal,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useGetCategories } from "@/services/products/category";
import { useEffect, useState } from "react";
import Link from "next/link";

interface Props {
  udpateCategory: (id: string) => void;
  categoryId: string;
}

export function CategoriesDropdown({ udpateCategory, categoryId }: Props) {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const { data: categories } = useGetCategories();

  useEffect(() => {
    udpateCategory(selectedCategory ?? "");
  }, [selectedCategory]);

  useEffect(() => {
    setSelectedCategory(categoryId || "");
  }, [categoryId]);
console.log(categories)
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild className="flex flex-1 items-start">
        <div
          className={`"cursor-pointer rounded-md border p-2 text-sm ${selectedCategory ? "text-zinc-800" : "text-gray-500"}`}
        >
          {selectedCategory
            ? categories?.category.find((category) => category.id === selectedCategory)
                ?.name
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
          <Link
            href="/products/category/add"
            className="flex items-center gap-2 py-2"
          >
            <PlusCircle />
            <span>Add Category</span>
          </Link>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
