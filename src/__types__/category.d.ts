export interface Category {
  id: string;
  name: string;
  description: string;
  prefix: string;
  business_id: string;
  createdAt: string;
  updatedAt: string;
}

export interface CategoryType{
  category: Category[];
  pagination: {
    total: number;
    page: number;
    perPage: number;
   totalPages: number;
  }
}


