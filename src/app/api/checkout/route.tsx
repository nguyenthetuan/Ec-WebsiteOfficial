import { createOrder, OrderDetail } from "@/lib/api/order";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const orderDetail: OrderDetail = body;

    // call your backend to process payment
    const result = await createOrder(orderDetail);

    return NextResponse.json({
      success: true,
      data: result.Data,
    });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, message: error.message },
      { status: 500 }
    );
  }
}
