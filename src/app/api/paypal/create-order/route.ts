import { NextResponse } from "next/server";
import { createPayPalOrder } from "@/lib/api/paypal";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { amount, referenceId } = body;

    if (!amount) {
      return NextResponse.json(
        { success: false, message: "Amount is required" },
        { status: 400 }
      );
    }

    const data = await createPayPalOrder({
      amount,
      referenceId
    });

    return NextResponse.json({ success: true, data }, { status: 200 });
  } catch (error: any) {
    return NextResponse.json(
      {
        success: false,
        message: error?.message || "Failed to create PayPal order",
      },
      { status: 500 }
    );
  }
}
