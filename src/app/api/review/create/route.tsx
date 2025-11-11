import { NextResponse } from "next/server";
import { config } from "@/constants/config";
import { createReview } from "@/lib/api/review";

export async function POST(req: Request) {
  try {
    const newReview = await req.json();
    const userId = (await config()).USER_ID;

    const data = await createReview({ ...newReview, userId });
    if (!data?.Success) {
      return NextResponse.json(
        { success: false, message: "Failed to create new review" },
        { status: 400 }
      );
    }

    const res = NextResponse.json({
      success: true,
      message: data?.Message,
    });

    return res;
  } catch (error: any) {
    console.error("Login error:", error);
    return NextResponse.json(
      { success: false, message: error.message },
      { status: 500 }
    );
  }
}
