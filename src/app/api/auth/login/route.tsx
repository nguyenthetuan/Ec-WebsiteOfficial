import { NextResponse } from "next/server";
import { loginUserApi } from "@/lib/api/auth";

export async function POST(req: Request) {
  try {
    const { username, password } = await req.json();

    const data = await loginUserApi(username, password);
    if (!data?.Data?.Token) {
      return NextResponse.json(
        { success: false, message: "Invalid credentials" },
        { status: 401 }
      );
    }

    const res = NextResponse.json({ success: true, user: data.Data.User });
    res.cookies.set("auth_token", data.Data.Token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      path: "/",
      sameSite: "lax",
      maxAge: 60 * 60 * 24,
    });

    return res;
  } catch (error: any) {
    console.error("Login error:", error);
    return NextResponse.json(
      { success: false, message: error.message },
      { status: 500 }
    );
  }
}
