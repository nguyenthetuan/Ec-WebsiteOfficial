import { config } from "@/constants/config";
import { getUserWishlist } from "@/lib/api/wishlist";
import { NextResponse } from "next/server";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);

    const pageIndex = Number(searchParams.get("pageIndex") || "1");
    const pageSize = Number(searchParams.get("pageSize") || "20");

    const userId = (await config()).USER_ID;
    const data = await getUserWishlist({
      userId,
      pageIndex,
      pageSize,
    });

    return NextResponse.json({ success: true, data: data }, { status: 200 });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, message: error.message || "Failed to user's wishlist" },
      { status: 500 }
    );
  }
}
