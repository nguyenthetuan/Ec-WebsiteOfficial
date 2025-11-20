export interface Product {
  ID: number;
  CategoryID: number;
  Name: string;
  Name_EN: string;
  Description: string;
  Description_EN: string;
  Link: string;
  Price: number;
  Price_USD: number;
  Stock: boolean;
  ImageUrl: string;
  Market: string;
  Brand: string;
  Condition: string;
  Url_Shop: string | null;
  CreatedDate: string; // ISO string
  CreatedBy: number;
  ModifiedDate: string; // ISO string
  ModifiedBy: number;
}
