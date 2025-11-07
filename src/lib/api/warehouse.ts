import request from "@/service/request";

const BASE_PATH = "/api/WareHouse";

interface SearchParams {
  id: number;
  status: string;
  nameSearch: string;
  pageSize: string;
  pageIndex: string;
}

/* -----------------------------  GET ALL INVENTORY IN WAREHOUSE ----------------------------- */
export async function getWarehouseInventory(searchParams: SearchParams) {
  console.log("Search params: ", searchParams);
  return request.get(`${BASE_PATH}/user`, searchParams);
}

/* -----------------------------  GET WAREHOUSE ITEM DETAIL ----------------------------- */
export async function getWarehouseDetail(id: number) {
  return request.get(`${BASE_PATH}/GetWareHouseDetail?id=${id}`);
}
