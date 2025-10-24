import { NextResponse } from "next/server";
import { capturePayPalOrder } from "@/lib/api/paypal";

export async function POST(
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

    const data = await capturePayPalOrder(orderId);

    return NextResponse.json({ success: true, data }, { status: 200 });
  } catch (error: any) {
    return NextResponse.json(
      {
        success: false,
        message: error?.message || "Failed to capture PayPal order",
      },
      { status: 500 }
    );
  }
}
