import { cookies } from "next/headers";

export async function config() {
  const cookieStore = await cookies();
  const userId = cookieStore.get("userId")?.value;
  const token = cookieStore.get("token")?.value;
  return { USER_ID: userId ? Number(userId) : null, TOKEN: token ? token : "" };
}
