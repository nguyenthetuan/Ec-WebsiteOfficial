import { config } from "@/constants/config";
import { getLocationsByUser } from "@/lib/api/location";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const userId = (await config()).USER_ID;
    const data = await getLocationsByUser(Number(userId));
    console.log('data', data);
    return NextResponse.json({ success: true, data: data }, { status: 200 });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, message: error.message || "Failed to fetch locations" },
      { status: 500 }
    );
  }
}
