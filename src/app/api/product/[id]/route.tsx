import { config } from "@/constants/config";
import { getProductDetail } from "@/lib/api/products";
import { NextResponse } from "next/server";

export async function GET({ params }: { params: { id: string } }) {
  try {
    const { id } = await params;
    const token = (await config()).TOKEN;

    if (!id || id === "0") {
      return NextResponse.json(
        { success: false, message: "Missing or invalid order ID" },
        { status: 400 }
      );
    }

    const data = await getProductDetail(id, token);

    if (!data) {
      return NextResponse.json(
        { success: false, message: "No product found" },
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
          "An unexpected error occurred while fetching product details.",
      },
      { status: 500 }
    );
  }
}
