import { Product } from "./product";

export interface CartProduct {
  CartProductID: number;
  AddedDate: string;
  Product: Product;
  Quantity: number;
  Weight: number;
  TotalPrice: number;
  TotalWeight: number;
  Length: number;
  Width: number;
  Height: number;
}

export interface CartData {
  CartId: number;
  UserId: number;
  TotalItems: number;
  TotalAmount: number;
  Products: CartProduct[];
}
export interface AddCartResponse {
  Data: {
    CartId: number;
    TotalAmount: number;
    TotalItems: number;
  };
  Message: string;
  Success: boolean;
}
