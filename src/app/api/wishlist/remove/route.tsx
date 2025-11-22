import { NextResponse } from "next/server";
import { config } from "@/constants/config";
import { removeFromWishlist } from "@/lib/api/wishlist";

export async function POST(req: Request) {
  try {
    const { productId } = await req.json();
    console.log("PRODUCT ID: ", productId);
    const userId = (await config()).USER_ID;

    const data = await removeFromWishlist({ userId, productId });
    if (!data?.Success) {
      return NextResponse.json(
        { success: false, message: "Failed to remove from wishlist" },
        { status: 400 }
      );
    }

    const res = NextResponse.json({
      success: true,
      message: data?.Message,
    });

    return res;
  } catch (error: any) {
    return NextResponse.json(
      { success: false, message: error.message },
      { status: 500 }
    );
  }
}
