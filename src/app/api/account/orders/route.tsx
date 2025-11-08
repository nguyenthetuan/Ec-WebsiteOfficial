import { config } from "@/constants/config";
import { getOrdersByUserId } from "@/lib/api/order";
import { NextResponse } from "next/server";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);

    const userId = Number((await config()).USER_ID);
    const status = searchParams.get("status") || "0";
    const pageSize = searchParams.get("pageSize") || "10";
    const pageIndex = searchParams.get("pageIndex") || "1";

    const result = await getOrdersByUserId({
      status: Number(status),
      userId,
      pageSize: Number(pageSize),
      pageIndex: Number(pageIndex),
    });

    // If getOrdersByUserId returns nothing or undefined
    const safeResult = result || [];

    return NextResponse.json({ success: true, data: safeResult });
  } catch (error: any) {
    console.error("Error fetching orders:", error);
    return NextResponse.json(
      { success: false, message: error.message || "Failed to fetch orders" },
      { status: 500 }
    );
  }
}
