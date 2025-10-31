import { resendCode } from "@/lib/api/auth";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const { email } = await req.json();

    const data = await resendCode(email);
    if (!data?.Success) {
      return NextResponse.json(
        { success: false, message: data?.Data },
        { status: 401 }
      );
    }

    const res = NextResponse.json({
      success: true,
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
