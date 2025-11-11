import request from "@/service/request";

const BASE_PATH = "/api/User";

export async function getProfile(id: number) {
  return await request.get(`${BASE_PATH}/getUserDetail`, { id });
}

export async function updateProfile() {
  return await request.get(`${BASE_PATH}/`);
}
