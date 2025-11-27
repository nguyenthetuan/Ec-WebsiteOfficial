import { AddLocation, Location, UpdateLocation } from "@/types/location";
import request from "@/service/request";
import { ApiResponse } from "@/types/api";
import axios from "axios";

const BASE_PATH = "/api/Location";

export async function getLocationsByUser(userId: number): Promise<Location[]> {
  console.log('userIdss', userId);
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
  updatedLoc: UpdateLocation
): Promise<ApiResponse<any>> {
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
    userID: localStorage.getItem(" UserId"),
  });
}

export async function getLocationById(
  id: number
): Promise<ApiResponse<Location>> {
  return await request.get<ApiResponse<Location>>(`${BASE_PATH}/${id}`);
}

export async function detectLocation() {
  const response = await axios.get(
    `https://api.ipdata.co?api-key=${process.env.IPDATA_API_KEY}`
  );
  return response.data;
}
