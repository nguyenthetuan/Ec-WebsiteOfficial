import { NextResponse } from "next/server";
import { removeProductFromCart } from "@/lib/api/cart";
import { config } from "@/constants/config";

export async function POST(req: Request) {
  try {
    const { productIds } = await req.json();
    const userId = Number((await config()).USER_ID);

    const data = await removeProductFromCart(userId, productIds);
    console.log("RESPONSE: ", data);
    if (!data?.Success) {
      return NextResponse.json(
        { success: false, message: "Failed to add product to cart" },
        { status: 400 }
      );
    }

    return NextResponse.json({ ...data });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, message: error.message },
      { status: 500 }
    );
  }
}
