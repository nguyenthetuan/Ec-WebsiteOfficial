import { NextResponse } from "next/server";
import { loginUserApi } from "@/lib/api/auth";

export async function POST(req: Request) {
  try {
    const { email, password } = await req.json();

    const data = await loginUserApi(email, password);
    if (!data?.Data?.Token) {
      return NextResponse.json(
        { success: false, message: "Invalid credentials" },
        { status: 401 }
      );
    }

    const res = NextResponse.json({
      success: true,
      email: data?.Data?.Email,
      message: data?.Data?.Message,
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
