import { AddLocation, Location } from "@/types/location";
import request from "@/service/request";
import { ApiResponse } from "@/types/api";

const BASE_PATH = "/api/Location";

export async function getLocationsByUser(userId: number): Promise<Location[]> {
  return await request.get<Location[]>(
    `${BASE_PATH}/getLocationsByUser?userId=${userId}`
  );
}

export async function createLocation(
  newLoc: AddLocation
): Promise<ApiResponse<AddLocation>> {
  return await request.post(`${BASE_PATH}/createLocation`, newLoc);
}

export async function deleteLocation(id: number): Promise<ApiResponse<number>> {
  return await request.delete(`${BASE_PATH}/deleteLocation`, { id });
}
