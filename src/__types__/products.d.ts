export interface ProductType {
  id: string;
  business_id: string;
  name: string;
  description: string;
  image: string;
  category: string;
  sku: string;
  price: number;
  createdAt: string;
  updatedAt: string;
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
