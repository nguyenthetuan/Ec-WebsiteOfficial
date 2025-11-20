export interface OrderSummaryProps {
  deliType: "direct" | "store";
}

export interface Checkout {
  userId?: number;
  productId: number;
  shippingAddressId: number;
  paymentMethod: string;
  shipFee: number;
  deliveryMethod: number;
  trackingNumber?: string; // Tracking number for Direct shipping
}

export interface CheckoutPayload {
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
}

export interface CheckoutResponse {
  success: boolean;
  message?: string;
  data?: {
    OrderId?: string | number;
    OrderCode?: string;
    TrackingNumber?: string;
  };
}
export interface OrderData {
  ID: number;
  OrderCode: string;
  TrackingNumber?: string;
  OrderDate?: string;
  CreatedDate?: string;
  OrderStatus?: string;
  Status?: number;
  OrderTotal?: number;
  TotalAmount?: number;
  GrandTotal?: number;
  ShippingFee?: number;
  ShippingMethod?: string;
  PaymentMethod?: string;
  PaymentStatus?: number;
  CustomerNote?: string;
  Currency?: string; // ✅ Thêm currency
  OrderItems?: Array<{
    ID: number;
    ProductName: string;
  }>;
  ShippingAddress?: {
    FullName: string;
    AddressLine1: string;
    City: string;
    PostalCode: string;
    Country: string;
  };
}

// ✅ Thêm interface cho ShippingAddress từ LocationEntity
export interface ShippingAddress {
  ID: number;
  UserId: number;
  Address1: string;
  Address2?: string;
  City: string;
  State?: string;
  Country: string;
  PostalCode: string;
  IsDefault: boolean;
}

export interface OrderDetailResponse {
  success: boolean;
  message?: string;
  data?: OrderData;
}

export interface OrderProduct {
  ID: number;
  OrderId: number;
  ProductId: number;
  Quantity: number;
  UnitPrice: number;
  TotalPrice: number;
  ProductName: string;
  ProductImage: string;
  CreatedDate: string; // ISO date string
  CreatedBy: number;
  ModifiedDate: string; // ISO date string
  ModifiedBy: number;
}

export interface OrderWithProductsResponse {
  Order: OrderData;
  Products: OrderProduct[];
  ShippingAddress?: ShippingAddress; // ✅ Thêm ShippingAddress
}

export interface OrderListItem {
  ID: number;
  OrderCode: string;
  OrderDate: string;
  OrderStatus: string;
  OrderTotal: number;
}

export interface OrderDetail {
  ID: number;
  OrderCode: string;
  TrackingNumber: string;
}

export interface OrderByUserParams {
  userId: number;
  status: number;
  pageIndex: number;
  pageSize: number;
}
