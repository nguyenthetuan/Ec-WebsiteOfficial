import { config } from "@/constants/config";
import { getWarehouseInventory } from "@/lib/api/warehouse";
import { NextResponse } from "next/server";

export async function GET(req: Request) {
  try {
    const userId = (await config()).TOKEN;
    const { searchParams } = new URL(req.url);

    const status = searchParams.get("category") || "0";
    const nameSearch = searchParams.get("nameSearch") || "";
    const pageIndex = searchParams.get("pageIndex") || "1";
    const pageSize = searchParams.get("pageSize") || "10";

    const result = await getWarehouseInventory({
      id: userId,
      status,
      nameSearch,
      pageIndex,
      pageSize,
    });

    // If getOrdersByUserId returns nothing or undefined
    const safeResult = result || [];

    return NextResponse.json({ success: true, data: safeResult });
  } catch (error: any) {
    console.error("Error fetching warehouse inventory:", error);
    return NextResponse.json(
      {
        success: false,
        message: error.message || "Failed to fetch warehouse inventory",
      },
      { status: 500 }
    );
  }
}
