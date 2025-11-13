import { NextRequest, NextResponse } from "next/server";
import { getDHLShippingCost } from "@/lib/api/dhl";

export async function POST(request: NextRequest) {
  try {
    const { shippingAddress, productInfo } = await request.json();

    const data = await getDHLShippingCost({ shippingAddress, productInfo });

    return NextResponse.json(data, { status: 200 });
  } catch (error: any) {
    return NextResponse.json(
      { error: "Failed to fetch DHL rates", message: error.message },
      { status: 500 }
    );
  }
}
