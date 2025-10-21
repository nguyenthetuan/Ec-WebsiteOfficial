import request from "@/service/request";

const BASE_PATH = "/api/WareHouse";

/* -----------------------------  GET ALL INVENTORY IN WAREHOUSE ----------------------------- */
export async function getWarehouseInventory(id: number) {
  return request.get(`${BASE_PATH}/user?id=${id}`);
}
