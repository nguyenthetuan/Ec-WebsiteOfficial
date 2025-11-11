export interface Review {
  ID: number;
  ProductId: number;
  ProductName: string;
  UserId: number;
  UserName: string;
  Rating: number;
  Comment: string;
  IsApproved: number;
  CreatedDate: string;
  ModifiedDate: string;
}

export interface CreateReview {
  ProductId: number;
  UserId?: number;
  OrderId: number;
  Rating: number;
  Comment: string;
}
