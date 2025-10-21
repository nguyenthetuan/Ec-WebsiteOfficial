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
}
