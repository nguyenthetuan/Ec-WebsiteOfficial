import request from "@/service/request";
import { config } from "@/constants/config";

interface GetSearchHistorParams {
  startDate: string | null;
  endDate: string | null;
  pageIndex: number;
  pageSize: number;
  searchKeyword: string;
  searchType: string;
}

const BASE_PATH = "api/SearchHistory";
export async function getSearchHistoryPaging({
  startDate,
  endDate,
  pageIndex,
  pageSize,
  searchKeyword,
  searchType,
}: GetSearchHistorParams) {
  const userIdCookies: any = (await config()).USER_ID;
  const params: Record<string, any> = {
    userId: userIdCookies,
    pageIndex,
    pageSize,
  };

  if (searchKeyword) params.searchKeyword = searchKeyword;
  if (searchType) params.searchType = searchType;
  if (startDate != null && startDate !== "" && startDate !== "null")
    params.startDate = startDate;
  if (endDate != null && endDate !== "" && endDate !== "null")
    params.endDate = endDate;

  const queryString = new URLSearchParams(params).toString();
  const url = `${BASE_PATH}/getSearchHistoryPaging?${queryString}`;

  console.log("✅ Final URL:", url); // 👉 kiểm tra trên console để chắc chắn không có 'null'
  return await request.post(url);
}

export async function deleteSearchHistory({ Ids }: any) {
  const url = `${BASE_PATH}/deleteSearchHistories`;
  return await request.post(url, Ids);
}

export async function createSearchHistory(params) {
  const url = `/api/SearchHistory/createSearchHistory`;
  const userId: any = (await config()).USER_ID;
  const formData = new FormData();
  formData.append("UserId", userId);
  formData.append("SearchType", params.SearchType);
  formData.append("SearchTerm", params.SearchTerm);
  if (params.ImageFile) {
    formData.append("ImageFile", params.ImageFile);
  }

  return await request.post(url, formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
}

export async function deleteAllHistory() {
  const userId: any = (await config()).USER_ID;
  const url = `${BASE_PATH}/DeleteSearchHistoriesByUser?userId=${userId}`;
  return await request.post(url);
}

