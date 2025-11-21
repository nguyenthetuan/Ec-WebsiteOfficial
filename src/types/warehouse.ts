export interface WarehouseItem {
  ID: number;
  OrderId: number;
  OrderCode: string;
  ProductId: number;
  ProductName: string;
  SKU: string;
  ProductImage: string;
  UserId: number;
  UserEmail: string | null;
  Weight: number;
  ChargeableWeight: number;
  Dimensions: string;
  ArrivalDate: string;
  StorageLocation: string | null;
  ShippingMethod: string;
  ActualShippingCost: number;
  UserPaidShipping: number;
  Status: string;
  CreatedDate: string;
  CreatedBy: number;
  ModifiedDate: string;
  ModifiedBy: number;
  ProductName_EN: string;
}

export interface WarehouseItemDetail {
  ID: number;
  OrderId: number;
  OrderCode: string;
  ProductImage: string;
  ProductName: string;
  SKU: string;
  Status: string;
  Weight: number;
  ChargeableWeight: number;
  Dimensions: string;
  StorageLocation: string | null;
  ArrivalDate: string;
  CreatedDate: string;
  DaysStored: number;
  DaysCharged: number;
  FreeDaysLeft: number;
  StorageFees: number;
  PaymentAmount: number;
  PaymentStatus: string;
}

export interface CombineOrdersBody {
  UserId: number;
  WarehouseItemIds: number[];
  TotalCombineShippingCost: number;
  TrackingNumber: string;
}

export interface CombineOrdersResponse {
  groupId: string;
  trackingNumber: string;
  totalShippingCost: number;
  itemCount: number;
  message: string;
}
