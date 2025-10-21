import { getOrdersByUserId } from "@/lib/api/order";
import { getWarehouseInventory } from "@/lib/api/warehouse";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const userId = 1;
    const result = await getWarehouseInventory(userId);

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
