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

export async function updateLocation(
  updatedLoc: AddLocation
): Promise<ApiResponse<AddLocation>> {
  return await request.put(`${BASE_PATH}/updateLocation`, updatedLoc);
}

export async function deleteLocation(id: number): Promise<ApiResponse<number>> {
  return await request.delete(`${BASE_PATH}/deleteLocation`, { id });
}

export async function setDefaultLocation(
  id: number
): Promise<ApiResponse<number>> {
  console.log("ID: ", id);
  return await request.put(`${BASE_PATH}/updateLocationDefault`, {
    id,
    userID: 1,
  });
}


export async function getLocationById(id: number): Promise<ApiResponse<Location>> {
  return await request.get<ApiResponse<Location>>(`${BASE_PATH}/${id}`);
}