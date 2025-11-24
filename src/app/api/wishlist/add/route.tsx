import { NextResponse } from "next/server";
import { config } from "@/constants/config";
import { addToWishlist } from "@/lib/api/wishlist";

export async function POST(req: Request) {
  try {
    const { productId } = await req.json();
    const userId = (await config()).USER_ID;

    const data = await addToWishlist({ userId, productId });
    console.log("DATA: ", data);
    if (!data?.Success) {
      return NextResponse.json(
        {
          success: false,
          message: data?.Message || "Failed to add to wishlist",
        },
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
