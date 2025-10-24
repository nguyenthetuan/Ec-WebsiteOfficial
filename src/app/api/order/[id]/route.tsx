import { NextResponse } from "next/server";
import { getOrderDetail } from "@/lib/api/order";

export async function GET(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    if (!id || id === "0") {
      return NextResponse.json(
        { success: false, message: "Missing or invalid order ID" },
        { status: 400 }
      );
    }

    const data = await getOrderDetail(id);

    if (!data) {
      return NextResponse.json(
        { success: false, message: "No order found" },
        { status: 404 }
      );
    }

    return NextResponse.json({ success: true, data }, { status: 200 });
  } catch (error: any) {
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
