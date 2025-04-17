export interface CategoryType {
  id: string;
  name: string;
  description: string;
  prefix: string;
  business_id: string;
  createdAt: string;
  updatedAt: string;
}

export type CreateOrUpdateCategoryType = Omit<
  CategoryType,
  "id" | "createdAt" | "updatedAt"
>;

export interface CategoryListResponse {
  status: number;
  success: boolean;
  message: string;
  data: {
    categories: CategoryType[];
  };
}

export interface CategoryResponse {
  status: number;
  success: boolean;
  message: string;
  data: {
    category: CategoryType;
  };
}
