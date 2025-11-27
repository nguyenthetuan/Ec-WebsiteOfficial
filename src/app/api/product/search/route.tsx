import { NextResponse } from "next/server";
import { getAllProducts, searchProductsByImage } from "@/lib/api/products";

// ✅ GET: Word search (mặc định)
export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);

    const categoryId = searchParams.get("categoryId") || "0";
    const nameSearch = searchParams.get("nameSearch") || "";
    const market = searchParams.get("market") || "";
    const pageIndex = searchParams.get("pageIndex") || "1";
    const pageSize = searchParams.get("pageSize") || "20";

    const data = await getAllProducts({
      categoryId,
      nameSearch,
      market,
      pageIndex,
      pageSize,
    });

    return NextResponse.json(data, {
      status: 200,
    });
  } catch (error) {
    console.error("Error fetching products:", error);
    return NextResponse.json(
      { error: "Failed to fetch products" },
      { status: 500 }
    );
  }
}
