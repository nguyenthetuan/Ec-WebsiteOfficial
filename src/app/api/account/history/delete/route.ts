import { deleteAllHistory } from "@/lib/api/searchHistory";
import { NextResponse } from "next/server";

export async function POST() {
  try {
    const result = await deleteAllHistory();

    return NextResponse.json(result, { status: 200 });
  } catch (error: any) {
    return NextResponse.json(
      { error: "Failed to delete search history", message: error.message },
      { status: 500 }
    );
  }
}
