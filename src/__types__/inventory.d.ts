import { ProductType } from "./products";

// If needed in full (not just as string)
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
  
  export interface InventoryListResponse {
    status: number;
    success: boolean;
    message: string;
    data: {
      inventories: InventoryType[];
      page: number;
      pageSize: number;
      total: number;
    };
  }
  
  export interface SingleInventoryResponse {
    status: number;
    success: boolean;
    message: string;
    data: InventoryType;
  }
  
  export type CreateOrUpdateInventoryType = Omit<
    InventoryType,
    "id" | "createdAt" | "updatedAt" | "product"
  >;
  