import request from "@/service/request";
import { ApiResponse } from "@/types/api";
import { CreateReview, Review } from "@/types/review";

const BASE_PATH = "/api/Review";

/* -----------------------------  GET ALL REVIEWS BY PRODUCT ID  ----------------------------- */
export async function getReviewsByProductId(
  productId: string,
  pageSize: number,
  pageIndex: number
): Promise<ApiResponse<Review[]>> {
  return await request.get(`${BASE_PATH}/getReviewsByProductId`, {
    productId,
    pageSize,
    pageIndex,
  });
}

export async function createReview(data: CreateReview) {
  return await request.post(`${BASE_PATH}/createReview`, data);
}
