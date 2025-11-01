import { getLocationsByUser } from "@/lib/api/location";
import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  try {
    const userId = 1;
    const data = await getLocationsByUser(userId);
    return NextResponse.json({ success: true, data: data }, { status: 200 });
  } catch (error: any) {
    return NextResponse.json({ success: false, message: error.message || "Failed to fetch locations" }, { status: 500 });
  }
 
}


