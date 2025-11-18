import { getLocationById } from "@/lib/api/location";
import { getProductDetail } from "@/lib/api/products";
import { NextResponse } from "next/server";

export async function GET(
  req: Request,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = await params;

    if (!id || id === "0") {
      return NextResponse.json(
        { success: false, message: "No location found" },
        { status: 400 }
      );
    }

    const data = await getLocationById(Number(id));

    if (!data) {
      return NextResponse.json(
        { success: false, message: "No location found" },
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
