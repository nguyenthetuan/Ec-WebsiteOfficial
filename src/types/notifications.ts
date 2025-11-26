export interface NotificationApiResponse {
  ID: number;
  UserId: number;
  WarehouseItemId?: number | null;
  ReferenceId?: string | null;
  NotificationType?: string | null;
  Title?: string | null;
  Message?: string | null;
  Amount?: number | null;
  PaymentLink?: string | null;
  PayloadJson?: string | null;
  IsRead?: boolean | null;
  ReadDate?: string | null;
  IsDeleted?: boolean | null;
  CreatedDate?: string | null;
  CreatedBy?: number | null;
  ModifiedDate?: string | null;
  ModifiedBy?: number | null;
}

export type NotificationPayloadJson = {
  type?: string;
  warehouseItemId?: string | number;
  amount?: string | number;
  paymentLink?: string;
  orderCode?: string;
  [key: string]: string | number | undefined;
};

