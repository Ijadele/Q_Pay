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
    order_number: string;
    total_amount: number;
    status: string;
    createdAt: string;
    updatedAt: string;
    orderProducts: OrderProduct[];
  }
  
  // For creating or updating orders
  export type CreateOrUpdateOrderType = Omit<
    Order,
    'id' | 'createdAt' | 'updatedAt' | 'orderProducts' | 'order_number'
  > & {
    orderProducts: {
      product_id: string;
      quantity: number;
    }[];
  };
  
  // List response type
  export interface OrderListResponse {
    status: number;
    success: boolean;
    message: string;
    data: {
      orders: Order[];
      page: number;
      pageSize: number;
      total: number;
    };
  }
  
  // Single order response type
  export interface SingleOrderResponse {
    status: number;
    success: boolean;
    message: string;
    data: Order;
  }  