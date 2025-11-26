import { NextResponse } from "next/server";
import { loginUserApi } from "@/lib/api/auth";

export async function POST(req: Request) {
  try {
    const { email, password } = await req.json();

    const data = await loginUserApi(email, password) as any;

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

    // For IP addresses and HTTP, use lax instead of strict, and only secure on HTTPS
    // Check if URL is HTTPS (in production with HTTPS)
    const url = new URL(req.url || "");
    const isHttps = url.protocol === "https:";
    const isSecure = isHttps && process.env.NODE_ENV === "production";
    
    res.cookies.set("token", token, {
      httpOnly: false, // client-side readable
      secure: isSecure, // Only secure on HTTPS
      sameSite: "lax", // Changed from "strict" to work with IP addresses and cross-site
      path: "/",
      maxAge: 60 * 60 * 24 * 7, // 7 days
    });

    res.cookies.set("userId", String(userId), {
      httpOnly: false, // client-side readable if needed
      secure: isSecure, // Only secure on HTTPS
      sameSite: "lax", // Changed from "strict" to work with IP addresses and cross-site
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
