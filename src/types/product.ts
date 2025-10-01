export type Product = {
  title: string;
  reviews: number;
  price: number;
  discountedPrice: number;
  id: number;
  imgs?: {
    thumbnails: string[];
    previews: string[];
  };
  //
  CategoryID?: number;
  CreatedBy?: number;
  CreatedDate?: string;
  Description?: string;
  ID?: number;
  ImageUrl?: string;
  Link?: string;
  Market?: string;
  ModifiedBy?: number;
  ModifiedDate?: string;
  Name?: string;
  Name_EN?: string;
  Price?: number;
  Stock?: boolean;
};
