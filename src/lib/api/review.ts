import request from "@/service/request";
import { ApiResponse } from "@/types/api";
import { Review } from "@/types/review";

const BASE_PATH = "/api/Review";

/* -----------------------------  GET ALL REVIEWS BY PRODUCT ID  ----------------------------- */
export async function getReviewsByProductId(
  productId: string
): Promise<Review[]> {
  return request.get(`${BASE_PATH}/getReviewsByProductId`, { productId });
}
