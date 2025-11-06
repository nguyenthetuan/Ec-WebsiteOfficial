import { NextResponse } from "next/server";
import { getAllProducts } from "@/lib/api/products";
import { config } from "@/constants/config";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const token = (await config()).TOKEN;

    const categoryId = searchParams.get("categoryId") || "0";
    const nameSearch = searchParams.get("nameSearch") || "";
    const market = searchParams.get("market") || "";
    const pageIndex = searchParams.get("pageIndex") || "1";
    const pageSize = searchParams.get("pageSize") || "20";

    const data = await getAllProducts(
      {
        categoryId,
        nameSearch,
        market,
        pageIndex,
        pageSize,
      },
      token
    );

    return NextResponse.json(data, {
      headers: {
        "Cache-Control": "public, s-maxage=60, stale-while-revalidate=120",
      },
    });
  } catch (error) {
    console.error("Error fetching products:", error);
    return NextResponse.json(
      { error: "Failed to fetch products" },
      { status: 500 }
    );
  }
}
