import { config } from "@/constants/config";
import { getCart } from "@/lib/api/cart";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const userId = (await config()).USER_ID;
    const token = (await config()).TOKEN;

    const data = await getCart(Number(userId), token);
    return NextResponse.json({ ...data }, { status: 200 });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, message: error.message || "Failed to get cart" },
      { status: 500 }
    );
  }
}
