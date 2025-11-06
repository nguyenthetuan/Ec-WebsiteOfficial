import { createOrder } from "@/lib/api/order";
import { NextResponse } from "next/server";
import { Checkout } from "@/types/order";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const orderDetail: Checkout = body;

    const result = await createOrder(orderDetail);

    if (!result?.Data) {
      return NextResponse.json(
        { success: false, message: "Failed to create order" },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      data: {
        ...result.Data,
      },
    });
  } catch (error: any) {
    console.error("Checkout error:", error);
    return NextResponse.json(
      { success: false, message: error.message },
      { status: 500 }
    );
  }
}
