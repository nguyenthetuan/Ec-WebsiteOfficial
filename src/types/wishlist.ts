export interface GetUserWishlist {
  userId: number;
  pageSize: number;
  pageIndex: number;
}

export interface ToggleWishlist {
  userId: number;
  productId: number;
}
