export interface OrderItem {
  productId: number;
  name: string;
  price: number;
  quantity: number;
  thumbnail?: string;
}

export interface OrderData {
  orderId: number;
  userId: number;
  status: string; // or number if backend uses enum codes (0=processing, etc.)
  totalAmount: number;
  paymentMethod: string;
  shippingAddressId?: number;
  createdAt: string; // ISO date string
  updatedAt?: string;
  items: OrderItem[];
}

export interface Order {
  ID: number;
  OrderCode: string;
  Status: number;
  PaymentStatus: number;
  PaymentMethod: string;
  TotalAmount: number;
  ShippingFee: number;
  GrandTotal: number;
  CreatedDate: Date;
}



export type CheckoutPayload = {
  userId: number;
  shippingAddressId: number;
  paymentMethod: string;
  shippingMethod?: string;
  shippingCost?: number;
  totalAmount?: number;
  products?: Array<{
    productName: string;
    description?: string;
    quantity: number;
    unitPrice: number;
    price: number;
    weight: number;
    length: number;
    width: number;
    height: number;
  }>;
  shippingAddress?: {
    fullName?: string;
    name?: string;
    addressLine1?: string;
    address?: string;
    city?: string;
    postalCode?: string;
    zip?: string;
    countryCode?: string;
    country?: string;
    email?: string;
    phone?: string;
  };
};


export type CheckoutResponse = {
  success: boolean;
  message?: string;
  data?: { 
    OrderId?: string | number; 
    OrderCode?: string;
    TrackingNumber?: string;
  };
};
export interface OrderSummaryProps {
  number: number;
  deliType: "direct" | "store" | "PayPal";
}



export interface OrderDetail {
  userId: number;
  shippingAddressId: number;
  paymentMethod: string;
  [key: string]: any;
}

export interface OrderData {
  OrderId: number;
  OrderCode: string;
  TotalAmount: number;
  ShippingFee: number;
  GrandTotal: number;
  PaymentMethod: string;
}

export interface OrderListItem {
  ID: number;
  OrderCode: string;
  Status: number;
  PaymentStatus: number;
  PaymentMethod: string;
  TotalAmount: number;
  ShippingFee: number;
  GrandTotal: number;
  CreatedDate: string;
}

export interface OrderDetailResponse {
  Order: {
    ID: number;
    OrderCode: string;
    UserId: number;
    Status: number;
    PaymentStatus: number;
    PaymentMethod: string;
    TotalAmount: number;
    ShippingFee: number;
    GrandTotal: number;
    Currency: string;
    ShippingAddressId: number;
    ShippingMethod: string;
    CreatedDate: string;
    ModifiedDate: string;
  };
  Products: Array<{
    ID: number;
    OrderId: number;
    ProductId: number;
    Quantity: number;
    UnitPrice: number;
    TotalPrice: number;
    ProductName: string;
    ProductImage: string;
    CreatedDate: string;
  }>;
}
