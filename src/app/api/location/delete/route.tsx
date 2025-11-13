import { NextResponse } from "next/server";
import { deleteLocation } from "@/lib/api/location";

export async function POST(req: Request) {
  try {
    const id = await req.json();

    const data = await deleteLocation(id);
    if (!data?.Success) {
      return NextResponse.json(
        { success: false, message: "Failed to delete location" },
        { status: 400 }
      );
    }

    const res = NextResponse.json({
      success: true,
      message: data?.Message,
    });

    return res;
  } catch (error: any) {
    console.error("Delete error:", error);
    return NextResponse.json(
      { success: false, message: error.message },
      { status: 500 }
    );
  }
}
