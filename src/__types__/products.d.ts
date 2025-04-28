import { CategoryType } from "./category";

  export interface InventoryType {
    id: string;
    business_id: string;
    product_id: string;
    quantity: number;
    reorder_level: number;
    createdAt: string;
    updatedAt: string;
    product: ProductType;
  }

export interface ProductType {
  id: string;
  name: string;
  sku: string;
  description: string;
  image: string | File;
  price: number;
  category_id: string;
  business_id: string;
  createdAt: string;
  updatedAt: string;
  category?: CategoryType;
}

export type CreateOrUpdateProductType = Omit<
  ProductType,
  "id" | "createdAt" | "updatedAt"
>;

export interface ProductListResponse {
  status: number;
  success: boolean;
  message: string;
  data: {
    products: ProductType[];
    page: number;
    pageSize: number;
    total: number;
  };
}

export interface SingleProductResponse {
  status: number;
  success: boolean;
  message: string;
  data: ProductType;
}