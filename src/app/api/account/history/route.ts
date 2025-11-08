import { NextRequest, NextResponse } from "next/server";
import {
  deleteSearchHistory,
  getSearchHistoryPaging,
} from "@/lib/api/searchHistory";
import moment from "moment";
import { bodyDeleteSearchHistory } from "@/types/searchHistory";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const userId = Number(searchParams.get("userId") || 1);
    const pageIndex = Number(searchParams.get("pageIndex") || 1);
    const pageSize = Number(searchParams.get("pageSize") || 10);

    const startDate =
      searchParams.get("startDate") === null
        ? null
        : String(searchParams.get("startDate"));

    const endDate =
      searchParams.get("endDate") === "null"
        ? null
        : String(searchParams.get("endDate"));
    const searchKeyword = String(searchParams.get("searchKeyword") || "");
    const searchType = String(searchParams.get("searchType") || "");
    const data = await getSearchHistoryPaging({
      userId,
      startDate,
      endDate,
      pageIndex,
      pageSize,
      searchKeyword,
      searchType,
    });
    return NextResponse.json(data);
  } catch (error) {
    console.error("Error fetching search history:", error);
    return NextResponse.json(
      { error: "Failed to fetch search history" },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body: bodyDeleteSearchHistory = await request.json();
    if (body.ids.length === 0) {
      return NextResponse.json(
        { error: "Failed to delete search history" },
        { status: 400 }
      );
    }
    const result = await deleteSearchHistory({ Ids: body.ids });
    return NextResponse.json(result, { status: 200 });
  } catch (error: any) {
    return NextResponse.json(
      { error: "Failed to delete search history", message: error.message },
      { status: 500 }
    );
  }
}
