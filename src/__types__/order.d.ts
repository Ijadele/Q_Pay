 // order.ts

export interface OrderProduct {
    id: number;
    order_id: string;
    product_id: string;
    quantity: number;
    createdAt: string;
    updatedAt: string;
    product: {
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
    };
  }
  
  export interface Order {
    id: string;
    business_id: string;
    order_name: string;
    order_number: string;
    total_amount: number;
    status: string;
    createdAt: string;
    updatedAt: string;
    orderProducts: OrderProduct[];
  }
  
  // For creating or updating orders
 export interface CreateOrderType {
  order_name: string;
  total_amount: number;
  products: {
    product_id: string;
    quantity: number;
  }[];
}

  // for updating orders
  export interface UpdateOrderStatusType {
  id: string;
  status: string;
}

  
  // List response type
  export interface OrderListResponse {
    status: number;
    success: boolean;
    message: string;
    data: {
      rows: Order[];
      count?: number;
    };
  }
  
  // Single order response type
  export interface SingleOrderResponse {
    status: number;
    success: boolean;
    message: string;
    data: Order;
  }  

  export interface OrderDashboardStats {
  allOrders: number;
  pending: number;
  completed: number;
  canceled: number;
  returned: number;
  damaged: number;
  customers: number;
}

export interface OrderDashboardStatsResponse {
  status: number;
  success: boolean;
  message: string;
  data: OrderDashboardStats;
}