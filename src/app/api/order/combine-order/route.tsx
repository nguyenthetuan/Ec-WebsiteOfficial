import { NextResponse } from "next/server";
import { config } from "@/constants/config";
import { combineOrders } from "@/lib/api/orderWarehouse";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const UserId = (await config()).USER_ID;

    const data = await combineOrders({ ...body, UserId });
    if (!data?.Success) {
      return NextResponse.json(
        { success: false, message: "Failed to create new location" },
        { status: 400 }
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
