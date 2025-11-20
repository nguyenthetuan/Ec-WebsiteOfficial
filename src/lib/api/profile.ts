import request from "@/service/request";
import { config } from "@/constants/config";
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

export async function updateUser(
  FirstName: string,
  LastName: string,
  Email: string,
  PhoneNumber: string
) {
  const userIdCookies: any = (await config()).USER_ID;
  const param = {
    ID: userIdCookies,
    FirstName: FirstName,
    LastName: LastName,
    Email: Email,
    Address: "",
    PhoneNumber: PhoneNumber,
    Status: 0,
  };
  return await request.put(`${BASE_PATH}/updateUser`, param);
}
