import { NextResponse } from "next/server";
import { addProductToCart } from "@/lib/api/cart";
import { config } from "@/constants/config";

export async function POST(req: Request) {
  try {
    const { productId } = await req.json();
    const userId = Number((await config()).USER_ID);

    if (!userId) {
      return NextResponse.json(
        { success: false, message: "Unauthorized" },
        { status: 401 }
      );
    }

    const data = await addProductToCart(userId, productId);
    if (!data?.Success) {
      return NextResponse.json(
        {
          success: false,
          message: "Failed to add product to cart",
        },
        { status: 400 }
      );
    }

    const res = NextResponse.json({
      success: true,
      message: data?.Message,
      data: data.Data,
    });

    return res;
  } catch (error: any) {
    return NextResponse.json(
      { success: false, message: error.message },
      { status: 500 }
    );
  }
}
