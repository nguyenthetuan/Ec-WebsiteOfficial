import { Product } from "./product";

export interface CartProduct {
  CartProductID: number;
  AddedDate: string;
  Product: Product;
  Quantity: number;
  Weight: number;
  TotalPrice: number;
  TotalWeight: number;
}

export interface CartData {
  CartId: number;
  UserId: number;
  TotalItems: number;
  TotalAmount: number;
  Products: CartProduct[];
}
