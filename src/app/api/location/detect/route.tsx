import { NextResponse } from "next/server";
import { detectLocation } from "@/lib/api/location";

export async function GET() {
  try {
    const data = await detectLocation();
    return NextResponse.json(data, { status: 200 });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, message: error.message },
      { status: 500 }
    );
  }
}
