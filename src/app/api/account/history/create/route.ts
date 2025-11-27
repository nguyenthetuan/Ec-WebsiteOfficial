import { NextResponse } from "next/server";
import { createSearchHistory } from "@/lib/api/searchHistory";

export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    console.log("formData", formData);

    // Lấy từng field
    const searchType = String(formData.get("SearchType") || "");
    const searchTerm = String(formData.get("SearchTerm") || "");
    const imageFile = formData.get("ImageFile");

    const payload: any = {
      SearchType: searchType,
      SearchTerm: searchTerm,
    };

    if (imageFile && imageFile instanceof File) {
      payload.ImageFile = imageFile;
    }

    const result = await createSearchHistory(payload);

    return NextResponse.json(result, { status: 201 });
  } catch (error: any) {
    return NextResponse.json(
      { error: "Failed to create search history", message: error.message },
      { status: 500 }
    );
  }
}
