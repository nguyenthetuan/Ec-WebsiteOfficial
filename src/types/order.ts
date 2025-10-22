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
