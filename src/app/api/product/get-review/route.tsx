import { getReviewsByProductId } from "@/lib/api/review";
import { NextResponse } from "next/server";

export async function GET({ params }: { params: { id: string } }) {
  try {
    const { id } = await params;

    if (!id || id === "0") {
      return NextResponse.json(
        { success: false, message: "Missing or invalid product ID" },
        { status: 400 }
      );
    }

    const data = await getReviewsByProductId(id);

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
