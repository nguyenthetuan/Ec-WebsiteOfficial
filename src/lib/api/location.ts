
import { Location } from "@/types/location";
import request from "@/service/request";

const BASE_PATH = "/api/Location";
export async function getLocationsByUser(userId:number): Promise<Location[]> {
    return await request.get<Location[]>(`${BASE_PATH}/getLocationsByUser?userId=${userId}`);
}