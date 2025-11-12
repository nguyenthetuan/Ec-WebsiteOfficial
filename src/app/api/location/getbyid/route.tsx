import { NextResponse } from "next/server";
import { getLocationById } from "@/lib/api/location";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");
    
    if (!id || isNaN(Number(id))) {
      return NextResponse.json(
        { success: false, message: "Invalid location ID" },
        { status: 400 }
      );
    }
    
    const data = await getLocationById(Number(id));
    return NextResponse.json(data, { status: 200 });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, message: error.message },
      { status: 500 }
    );
  }
}