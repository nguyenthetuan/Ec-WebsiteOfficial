import { NextResponse } from "next/server";
import { getPayPalOrderDetails } from "@/lib/api/paypal";

export async function GET(
  req: Request,
  { params }: { params: { orderId: string } }
) {
  try {
    const { orderId } = params;

    if (!orderId) {
      return NextResponse.json(
        { success: false, message: "Order ID is required" },
        { status: 400 }
      );
    }

    const data = await getPayPalOrderDetails(orderId);

    return NextResponse.json({ success: true, data }, { status: 200 });
  } catch (error: any) {
    return NextResponse.json(
      {
        success: false,
        message: error?.message || "Failed to get PayPal order details",
      },
      { status: 500 }
    );
  }
}
