import { resetPassword } from "@/lib/api/profile";
import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const email = String(searchParams.get("email"));
  const code = String(searchParams.get("code"));
  const newPassword = String(searchParams.get("newPassword"));

  try {
    const result = await resetPassword(email, code, newPassword);
    return NextResponse.json({ success: true, data: result });
  } catch (error: any) {
    console.error("Error send mail:", error);
    return NextResponse.json(
      { success: false, message: error.message || "Failed send mail" },
      { status: 500 }
    );
  }
}
