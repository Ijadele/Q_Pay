export interface CategoryType {
  id: string;
  name: string;
  description: string;
  prefix: string;
  business_id: string;
  createdAt: string;
  updatedAt: string;
}

export interface CategoryListResponse {
  status: number;
  success: boolean;
  message: string;
  data: CategoryType[];
}
