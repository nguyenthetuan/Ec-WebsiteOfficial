import request from "@/service/request";
import { RegisterData } from "@/types/auth";
import { ApiResponse } from "./helpers";

export async function loginUserApi(username: string, password: string) {
  return await request.post("/api/Home/loginWeb", {
    Username: username,
    Password: password,
  });
}

export async function registerApi(registerData: RegisterData) {
  const formData = new FormData();
  for (const key in registerData) {
    if (
      registerData[key as keyof RegisterData] !== undefined &&
      registerData[key as keyof RegisterData] !== null
    ) {
      formData.append(key, registerData[key as keyof RegisterData] as any);
    }
  }
  return await request.post<ApiResponse<any>>("/api/User/register", formData);
}

export async function verifyEmail(email: string, code: string) {
  const formData = new FormData();
  formData.append("email", email);
  formData.append("code", code);

  return await request.post("/api/User/verify-email", formData);
}

export async function resendCode(email: string) {
  return await request.post(`/api/User/resendCode?email=${email}`);
}

export async function getUserProfileApi(token: string) {
  return await request.get("/api/Auth/Profile");
}

export async function updateProfileApi(profile: any) {
  return await request.post("/api/User/addOrUpdateUser", profile);
}
export async function forgotPassword(email: string) {
  const param = new FormData();
  param.append("email", email);
  return await request.post(`/api/User/forgot-password`, param);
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
  return await request.post(`/api/User/reset-password`, param);
}
