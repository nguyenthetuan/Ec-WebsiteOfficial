import { NextResponse } from "next/server";
import { loginUserApi } from "@/lib/api/auth";

export async function POST(req: Request) {
  try {
    const { email, password } = await req.json();

    const data = await loginUserApi(email, password);

    if (!data?.Success) {
      return NextResponse.json(
        { success: false, message: "Invalid credentials" },
        { status: 400 }
      );
    }

    const token = data?.Data?.Token;
    const userId = data?.Data?.UserId;

    const res = NextResponse.json({
      success: true,
      email: data?.Data?.Emailuser,
      token,
      userId,
    });

    // ✅ Save both token & userId as cookies
    res.cookies.set("token", token, {
      httpOnly: true, // secure: cannot be accessed by JavaScript
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      path: "/",
      maxAge: 60 * 60 * 24 * 7, // 7 days
    });

    res.cookies.set("userId", String(userId), {
      httpOnly: false, // client-side readable if needed
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
    });

    return res;
  } catch (error: any) {
    console.error("Login error:", error);
    return NextResponse.json(
      { success: false, message: error.message || "Login failed" },
      { status: 500 }
    );
  }
}
