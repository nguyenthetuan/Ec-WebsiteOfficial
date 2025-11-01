import { NextResponse } from "next/server";
import { getAllFAQs } from "@/lib/api/faq";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);

    const searchKeyword = searchParams.get("searchKeyword") || "";
    const pageIndex = searchParams.get("pageIndex") || "1";
    const pageSize = searchParams.get("pageSize") || "20";

    const data = await getAllFAQs({
      searchKeyword,
      pageIndex,
      pageSize,
    });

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
