import request from "@/service/request";

export async function loginUserApi(username: string, password: string) {
  return await request.post("/api/Home/loginWeb", { username, password });
}

export async function getUserProfileApi(token: string) {
  return await request.get(
    "/api/Auth/Profile",
    {},
    {
      headers: { Authorization: `Bearer ${token}` },
    }
  );
}
