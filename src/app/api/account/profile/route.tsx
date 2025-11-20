import { config } from "@/constants/config";
import { getProfile } from "@/lib/api/profile";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const userId = Number((await config()).USER_ID);

    console.log("USER ID: ", userId);
    const result = await getProfile(userId);

    return NextResponse.json({ success: true, data: result });
  } catch (error: any) {
    console.error("Error fetching orders:", error);
    return NextResponse.json(
      { success: false, message: error.message || "Failed to fetch orders" },
      { status: 500 }
    );
  }
}
