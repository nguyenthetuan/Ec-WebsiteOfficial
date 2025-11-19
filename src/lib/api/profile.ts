import request from "@/service/request";

const BASE_PATH = "/api/User";

export async function getProfile(id: number) {
  return await request.get(`${BASE_PATH}/getUserDetail`, { id });
}

export async function updateProfile() {
  return await request.get(`${BASE_PATH}/`);
}

export async function forgotPassword(email: string) {
  const param = new FormData();
  param.append("email", email);
  return await request.post(`${BASE_PATH}/forgot-password`, param);
}

export async function resetPassword(
  email: string,
  code: string,
  newPassword: string
) {
  const param = new FormData();
  param.append("email", email);
  param.append("code", code);
  param.append("newPassword", newPassword);
  return await request.post(`${BASE_PATH}/reset-password`, param);
}
