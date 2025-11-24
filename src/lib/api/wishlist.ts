import request from "@/service/request";
import { GetUserWishlist, ToggleWishlist } from "@/types/wishlist";
import { ApiResponse } from "./helpers";

const BASE_PATH = "api/Wishlist";

export const getUserWishlist = async (
  params: GetUserWishlist
): Promise<ApiResponse<any>> => {
  return await request.get(`${BASE_PATH}/getUserWishlist`, params);
};

export const addToWishlist = async (
  body: ToggleWishlist
): Promise<ApiResponse<any>> => {
  console.log("BODY: ", {
    UserID: body.userId,
    ProductID: body.productId,
  });
  return await request.post(`${BASE_PATH}/addToWishlist`, {
    UserID: body.userId,
    ProductID: body.productId,
  });
};

export const removeFromWishlist = async (
  params: ToggleWishlist
): Promise<ApiResponse<any>> => {
  return await request.delete(`${BASE_PATH}/removeFromWishlist`, { params });
};

export const toggleWishlist = async (
  body: ToggleWishlist
): Promise<ApiResponse<any>> => {
  return await request.post(`${BASE_PATH}/toggleWishlist`, body);
};
