import { NextResponse } from "next/server";
import { getAllCategories } from "@/lib/api/category";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);

    const pageIndex = Number(searchParams.get("pageIndex") || "1");
    const pageSize = Number(searchParams.get("pageSize") || "20");

    const data = await getAllCategories({
      pageIndex,
      pageSize,
    });

    return NextResponse.json(data, {
      headers: {
        // ✅ Cache optimization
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
