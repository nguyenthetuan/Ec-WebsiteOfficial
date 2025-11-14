import { getDHLDetails } from "@/lib/api/products";
import { NextResponse } from "next/server";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");

    if (!id || id === "0") {
      return NextResponse.json(
        { success: false, message: "Missing or invalid product ID" },
        { status: 400 }
      );
    }

    const data = await getDHLDetails(id);
    console.log("data", data);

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
          "An unexpected error occurred while fetching product DHL details.",
      },
      { status: 500 }
    );
  }
}
