import { getWarehouseDetail } from "@/lib/api/warehouse";
import { NextResponse } from "next/server";

export async function GET(
  req: Request,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = params;

    if (!id || id === "0") {
      return NextResponse.json(
        { success: false, message: "Missing or invalid order ID" },
        { status: 400 }
      );
    }

    const data = await getWarehouseDetail(Number(id));

    if (!data) {
      return NextResponse.json(
        { success: false, message: "No warehouse item found" },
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
          "An unexpected error occurred while fetching warehouse item details.",
      },
      { status: 500 }
    );
  }
}
