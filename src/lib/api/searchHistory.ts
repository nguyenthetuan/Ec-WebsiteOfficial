import request from "@/service/request";

interface GetSearchHistorParams {
  userId: number;
  startDate: string;
  endDate: string;
  pageIndex: number;
  pageSize: number;
  searchKeyword: string;
  searchType: string;
}

const BASE_PATH = "api/SearchHistory";
export async function getSearchHistoryPaging({
  userId,
  startDate,
  endDate,
  pageIndex,
  pageSize,
  searchKeyword,
  searchType,
}: GetSearchHistorParams) {
  const url = `${BASE_PATH}/getSearchHistoryPaging?userId=${userId}&searchKeyword=${searchKeyword}&searchType=${searchType}&pageIndex=${pageIndex}&pageSize=${pageSize}&startDate=${startDate}&endDate=${endDate}`;
  return await request.post(url);
}

export async function deleteSearchHistory({ Ids }: any) {
  const url = `${BASE_PATH}/deleteSearchHistories`;
  return await request.post(url, Ids);
}







