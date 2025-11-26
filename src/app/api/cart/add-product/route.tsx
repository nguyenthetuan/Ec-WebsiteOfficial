import { NextResponse } from "next/server";
import { addProductToCart } from "@/lib/api/cart";
import { config } from "@/constants/config";
import { cookies } from "next/headers";

export async function POST(req: Request) {
  try {
    const { productId, userId: userIdFromBody } = await req.json();
    
    // Try to get userId from multiple sources (cookies, request body, or headers)
    let userId = userIdFromBody;
    
    if (!userId) {
      const configData = await config();
      userId = configData.USER_ID;
    }
    
    // Fallback: try to get from Authorization header or cookie directly
    if (!userId) {
      const cookieStore = await cookies();
      const userIdCookie = cookieStore.get("userId")?.value;
      if (userIdCookie) {
        userId = Number(userIdCookie);
      }
    }

    if (!userId || userId <= 0) {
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
