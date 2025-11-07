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
