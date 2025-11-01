import { NextResponse } from "next/server";
import { getSupplierPaging } from "@/lib/api/searchHistory";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const userId = Number(searchParams.get("userId") || 1);
    const pageIndex = Number(searchParams.get("pageIndex") || 1);
    const pageSize = Number(searchParams.get("pageSize") || 10);

    const data = await getSupplierPaging({ userId, pageIndex, pageSize });
    return NextResponse.json(data);
  } catch (error) {
    console.error("Error fetching search history:", error);
    return NextResponse.json({ error: "Failed to fetch search history" }, { status: 500 });
  }
}


