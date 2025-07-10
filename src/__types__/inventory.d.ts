export interface InventoryProduct {
  id: string;
  name: string;
  description: string;
  image: string;
  unit: string;
  expiryDate: string;
  category_id: string;
  business_id: string;
  sku: string;
  price: number;
  createdAt: string;
  updatedAt: string;
  category: {
    id: string;
    name: string;
    description: string;
    business_id: string;
    createdAt: string;
    updatedAt: string;
  };
}

export interface InventoryType {
  id: string;
  business_id: string;
  product_id: string;
  quantity: number;
  reorder_level: number;
  createdAt: string;
  updatedAt: string;
  product: InventoryProduct;
  // category: {
  //   id: string;
  //   name: string;
  //   description: string;
  //   business_id: string;
  //   createdAt: string;
  //   updatedAt: string;
  // };
}

export interface InventoryListResponse {
  status: number;
  success: boolean;
  message: string;
  data: {
    inventory: InventoryType[];
    pagination: {
      total: number;
      page: number | null;
      perPage: number | null;
      totalPages: number | null;
    };
  };
}

export interface SingleInventoryResponse {
  status: number;
  success: boolean;
  message: string;
  data: InventoryType;
}
