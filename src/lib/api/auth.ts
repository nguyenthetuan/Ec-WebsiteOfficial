import request from "@/service/request";

interface RegisterData {
  FirstName: string;
  LastName: string;
  Email: string;
  Password: string;
}

export async function loginUserApi(username: string, password: string) {
  return await request.post("/api/Home/loginWeb", { username, password });
}

export async function registerApi(registerData: RegisterData) {
  return await request.post("/api/User/register", registerData);
}

export async function getUserProfileApi(token: string) {
  return await request.get("/api/Auth/Profile");
}
