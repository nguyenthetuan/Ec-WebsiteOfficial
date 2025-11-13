import { getReviewsByProductId } from "@/lib/api/review";
import { NextResponse } from "next/server";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);

    const id = searchParams.get("id") || "0";
    const pageIndex = searchParams.get("pageIndex") || "1";
    const pageSize = searchParams.get("pageSize") || "20";

    if (!id || id === "0") {
      return NextResponse.json(
        { success: false, message: "Missing or invalid product ID" },
        { status: 422 }
      );
    }

    const data = await getReviewsByProductId(id, pageSize, pageIndex);

    if (!data) {
      return NextResponse.json(
        { success: false, message: "No reviews found" },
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
          "An unexpected error occurred while fetching reviews.",
      },
      { status: 500 }
    );
  }
}
