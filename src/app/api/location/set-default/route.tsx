import { NextResponse } from "next/server";
import { setDefaultLocation } from "@/lib/api/location";

export async function POST(req: Request) {
  try {
    const id = await req.json();
    const data = await setDefaultLocation(id);

    console.log("Response: ", data);

    if (!data?.Success) {
      return NextResponse.json(
        { success: false, message: "Failed to set default location" },
        { status: 400 }
      );
    }

    const res = NextResponse.json({
      success: true,
      message: data?.Message,
    });

    return res;
  } catch (error: any) {
    return NextResponse.json(
      { success: false, message: error.message },
      { status: 500 }
    );
  }
}
