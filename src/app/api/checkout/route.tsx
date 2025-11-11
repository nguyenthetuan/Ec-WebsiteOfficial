import { createOrder } from "@/lib/api/orderWarehouse";
import { NextResponse } from "next/server";
import { Checkout } from "@/types/order";
import { config } from "@/constants/config";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const orderDetail: Checkout = body;
    const userId = (await config()).USER_ID;

    const result = await createOrder({ ...orderDetail, userId });
    console.log("RESPONSE: ", result);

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
