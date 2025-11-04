import { NextResponse } from "next/server";
import { createLocation } from "@/lib/api/location";

export async function POST(req: Request) {
  try {
    const newLoc = await req.json();

    const data = await createLocation(newLoc);
    if (!data?.Success) {
      return NextResponse.json(
        { success: false, message: "Failed to create new location" },
        { status: 401 }
      );
    }

    const res = NextResponse.json({
      success: true,
      message: data?.Message,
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
