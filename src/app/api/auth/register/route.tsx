import { registerApi } from "@/lib/api/auth";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const { FirstName, LastName, Email, Password } = await req.json();

    const data = await registerApi({ FirstName, LastName, Email, Password });
    if (!data?.Data?.Token) {
      return NextResponse.json(
        { success: false, message: "Invalid credentials" },
        { status: 401 }
      );
    }

    const res = NextResponse.json({
      success: true,
      email: data.Data.Emailuser,
      token: data.Data.Token,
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
