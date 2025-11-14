import { NextResponse } from "next/server";
import axios from "axios";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { amount, referenceId, userId, description } = body;

    if (!amount) {
      return NextResponse.json(
        { success: false, message: "Amount is required" },
        { status: 400 }
      );
    }

    if (!referenceId) {
      return NextResponse.json(
        { success: false, message: "ReferenceId is required" },
        { status: 400 }
      );
    }

    // Gọi backend endpoint để tạo PayPal order
    const response = await axios.post(
      `${process.env.NEXT_PUBLIC_BASE_URL}/api/OrderWarehouse/create-paypal-order`,
      {
        Amount: parseFloat(amount),
        ReferenceId: referenceId,
        UserId: userId || 7,
        Description: description
      },
      {
        headers: {
          "Content-Type": "application/json",
        },
      }
    );

    if (response.data?.Success) {
      const data = response.data.Data;
      return NextResponse.json({
        success: true,
        orderId: data.orderId,
        approveLink: data.approveLink,
        referenceId: data.referenceId
      }, { status: 200 });
    } else {
      return NextResponse.json(
        {
          success: false,
          message: response.data?.Message || "Failed to create PayPal order",
        },
        { status: 500 }
      );
    }
  } catch (error: any) {
    console.error("PayPal order creation error:", error);
    return NextResponse.json(
      {
        success: false,
        message: error?.response?.data?.Message || error?.message || "Failed to create PayPal order",
      },
      { status: 500 }
    );
  }
}
