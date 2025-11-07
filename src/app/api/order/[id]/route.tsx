import { NextResponse } from "next/server";
import { getOrderDetail } from "@/lib/api/order";

// ✅ Correct signature for App Router dynamic routes
export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    console.log("Order ID:", id);

    // Validate ID
    if (!id || id === "0" || id === "undefined" || id === "null") {
      return NextResponse.json(
        { success: false, message: "Missing or invalid order ID" },
        { status: 400 }
      );
    }

    // Fetch order details
    const data = await getOrderDetail(id);

    if (!data) {
      return NextResponse.json(
        { success: false, message: "Order not found" },
        { status: 404 }
      );
    }

    return NextResponse.json(
      { success: true, data },
      {
        status: 200,
        headers: {
          "Cache-Control": "no-store", // Prevent caching for fresh data
        },
      }
    );
  } catch (error: any) {
    console.error("❌ Error fetching order details:", error);

    return NextResponse.json(
      {
        success: false,
        message:
          error?.message ||
          "An unexpected error occurred while fetching order details.",
      },
      { status: 500 }
    );
  }
}
