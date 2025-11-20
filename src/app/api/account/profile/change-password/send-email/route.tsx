import { config } from "@/constants/config";
import { forgotPassword, getProfile } from "@/lib/api/profile";
import { NextResponse, NextRequest } from "next/server";

export async function POST(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const email = String(searchParams.get("email"));
  try {
    const result = await forgotPassword(email);
    return NextResponse.json({ success: true, data: result });
  } catch (error: any) {
    console.error("Error send mail:", error);
    return NextResponse.json(
      { success: false, message: error.message || "Failed send mail" },
      { status: 500 }
    );
  }
}
